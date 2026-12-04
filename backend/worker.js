/* ═══════════════════════════════════════════════════════════════
   Комментарии под проектами — бэкенд для Cloudflare Workers + D1
   ───────────────────────────────────────────────────────────────
   GET    /comments?project=cys   → { items: [ {id, project, name, text, at} ] }
   POST   /comments { project, name, text }
                                   → 201 { item: {...} }
   DELETE /comments?id=42         → 204   (нужен токен, см. ADMIN_TOKEN)

   Настройки (wrangler.toml или переменные окружения):
     DB            — биндинг D1
     ADMIN_TOKEN   — токен для удаления комментариев (секрет)
   ═══════════════════════════════════════════════════════════════ */

const NAME_MAX = 32;
const TEXT_MAX = 600;
const RATE_PER_HOUR = 6;          // комментариев с одного IP в час
const MAX_PER_PROJECT = 500;

/* CORS-заголовки зависят от запроса (origin может меняться), поэтому
   ALLOW не хранится в глобале: это убирает гонку между запросами. */
const corsHeaders = allow => ({
  'Access-Control-Allow-Origin': allow,
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
  'Vary': 'Origin',
});

const json = (data, status = 200, allow = '*') => new Response(JSON.stringify(data), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    ...corsHeaders(allow),
    'Cache-Control': 'no-store',
  },
});

/* preflight: у 204 не должно быть тела, иначе fetch в браузере падает
   с «Failed to fetch» ещё до отправки POST */
const preflight = allow => new Response(null, { status: 204, headers: corsHeaders(allow) });

const fail = (error, status, allow = '*') => json({ error }, status, allow);

/* ── санитайзер: убираем управляющие символы и HTML-скобки ── */
function clean(value, max) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ')   /* управляющие символы */
    .replace(/[<>]/g, '')                              /* HTML не принимаем */
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

const slugOk = s => /^[a-z0-9][a-z0-9._-]{0,39}$/i.test(s);

/* ── IP для лимитов ── */
function ipOf(request) {
  return request.headers.get('CF-Connecting-IP')
      || request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim()
      || '0.0.0.0';
}

async function rateLimited(db, ip) {
  const row = await db.prepare(
    `SELECT COUNT(*) AS n FROM posts
      WHERE ip = ?1 AND created_at > (unixepoch() - 3600)`
  ).bind(ip).first();
  return (row && row.n >= RATE_PER_HOUR) === true;
}

/* ── публичное чтение ── */
async function list(env, url, allow) {
  const project = clean(url.searchParams.get('project') || '', 40);
  if (!slugOk(project)) return fail('bad project', 400, allow);

  const { results } = await env.DB.prepare(
    `SELECT id, project, name, text, created_at AS at
       FROM posts
      WHERE project = ?1 AND hidden = 0
      ORDER BY created_at ASC
      LIMIT ${MAX_PER_PROJECT}`
  ).bind(project).all();

  return json({ items: results || [] }, 200, allow);
}

/* ── публичная запись ── */
async function create(request, env, allow) {
  let body;
  try { body = await request.json(); }
  catch { return fail('нужен json', 400, allow); }

  const project = clean(body.project, 40);
  const name    = clean(body.name, NAME_MAX);
  const text    = clean(body.text, TEXT_MAX);

  if (!slugOk(project))   return fail('bad project', 400, allow);
  if (name.length < 2)    return fail('слишком короткое имя', 400, allow);
  if (text.length < 3)    return fail('слишком короткий комментарий', 400, allow);

  const ip = ipOf(request);
  if (await rateLimited(env.DB, ip)) {
    return fail('слишком много комментариев, попробуй позже', 429, allow);
  }

  const res = await env.DB.prepare(
    `INSERT INTO posts (project, name, text, ip, created_at)
     VALUES (?1, ?2, ?3, ?4, unixepoch())
     RETURNING id, project, name, text, created_at AS at`
  ).bind(project, name, text, ip).first();

  return json({ item: res }, 201, allow);
}

/* ── удаление (модерация) ── */
async function remove(request, env, url, allow) {
  const token = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!env.ADMIN_TOKEN || token !== env.ADMIN_TOKEN) return fail('нет доступа', 401, allow);

  const id = Number(url.searchParams.get('id'));
  if (!Number.isInteger(id)) return fail('bad id', 400, allow);

  await env.DB.prepare(`DELETE FROM posts WHERE id = ?1`).bind(id).run();
  return new Response(null, { status: 204, headers: corsHeaders(allow) });
}

export default {
  async fetch(request, env) {
    const allow = env.ALLOWED_ORIGIN || '*';
    if (request.method === 'OPTIONS') return preflight(allow);
    if (!env.DB) return fail('нет привязки D1 (DB)', 500, allow);

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';

    try {
      if (path === '/comments' && request.method === 'GET')  return await list(env, url, allow);
      if (path === '/comments' && request.method === 'POST') return await create(request, env, allow);
      if (path === '/comments' && request.method === 'DELETE') return await remove(request, env, url, allow);
      if (path === '/health') return json({ ok: true, ts: Date.now() }, 200, allow);
      return fail('not found', 404, allow);
    } catch (e) {
      console.error('comments api error:', e);
      return fail('внутренняя ошибка', 500, allow);
    }
  },
};
