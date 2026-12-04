-- Комментарии под проектами. Применяется один раз:
--   wrangler d1 execute comments-db --file=./schema.sql

CREATE TABLE IF NOT EXISTS posts (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  project    TEXT    NOT NULL,
  name       TEXT    NOT NULL,
  text       TEXT    NOT NULL,
  ip         TEXT,
  hidden     INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS posts_project_created
  ON posts (project, created_at);

-- лимит считается по самим posts за последний час (см. RATE_PER_HOUR),
-- отдельная таблица hits не нужна.
-- спрятать спам, не удаляя:
--   UPDATE posts SET hidden = 1 WHERE id = 42;
