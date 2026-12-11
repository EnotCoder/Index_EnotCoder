/* ═══════════════════════════════════════════════════════════════
   EnotCoder — данные сайта
   Отдельный файл, чтобы контент (проекты/галерея/статьи) можно
   было обновлять без правок логики в script.js.
   ═══════════════════════════════════════════════════════════════ */

const SITE_CONFIG = {
  githubUser: 'EnotCoder',
  apiUrl: 'https://api.github.com/users/EnotCoder/repos?per_page=100&sort=updated',
  // Репозиторий самого сайта не показываем в портфолио.
  siteRepos: ['index_enotcoder'],
};

const GITHUB_USER = SITE_CONFIG.githubUser;
const API_URL = SITE_CONFIG.apiUrl;
const SITE_REPOS = SITE_CONFIG.siteRepos;

const GLYPHS = '█▓▒░<>/\\{}[]()=+*#@$%&!?~^|01';

/* ─────────── цвета языков ─────────── */
const LANG_COLORS = {
  'Rust':     '#ff7a45',
  'C++':      '#6ea8fe',
  'GDScript': '#4ecdc4',
  'Python':   '#ffd93d',
  'Rasi':     '#a78bfa',
  'Makefile': '#a3e635',
  'C':        '#4cc9f0',
  'Shell':    '#89e051',
  'Lua':      '#8b7cf6',
  'HTML':     '#e34c26',
};
const PRIMARY_LANGS = ['Rust', 'C++', 'GDScript', 'Python'];
const langColor = l => LANG_COLORS[l] || '#a78bfa';
const bucketOf  = l => PRIMARY_LANGS.includes(l) ? l : 'other';

/* ═══════════════════════════════════════════════════════════
   ПРОЕКТЫ (статический снимок GitHub)
   Описания сверены с README каждого репозитория.
   При открытии сайта данные подтягиваются свежими через API.
   ═══════════════════════════════════════════════════════════ */
const SNAPSHOT = [
  {
    name: 'CYS', full: 'Create your Shop',
    lang: 'Rust', short: 'rs', bucket: 'Rust',
    stars: 3, forks: 0, license: 'GPL-3.0', pushed: '2026-12-11', beta: true,
    desc: '2D-песочница про свой магазин на Rust + wgpu: укладываешь полы, стены и декор, закупаешь стеллажи, обслуживаешь NPC-покупателей и следишь, чтобы бизнес не разорился. ECS на specs, балансировка на Lua.',
    tags: ['wgpu', 'specs', 'winit', 'mlua', 'sandbox'],
    shot: 'cys', icon: 'cys',
    downloads: [
      { label: 'Windows', url: 'https://github.com/EnotCoder/CYS/releases/download/0.2.4/CYS-0.1.3-setup.exe', kind: 'windows' },
      { label: 'Android', url: 'https://github.com/EnotCoder/CYS/releases/download/0.2.4/CYS-0.1.3.apk', kind: 'android' },
      { label: 'Linux',   url: 'https://github.com/EnotCoder/CYS/releases/download/0.2.4/CYS-0.1.3-x86_64.AppImage', kind: 'linux' },
    ],
  },
  {
    name: 'pixesh', full: null,
    lang: 'Rust', short: 'rs', bucket: 'Rust',
    stars: 3, forks: 0, license: 'MIT', pushed: '2026-11-07',
    desc: 'Минималистичный редактор пиксель-арта на Rust + egui: 17 эффектов с live-превью, слои, анимация кадров, трансформация выделения, настраиваемый интерфейс с перетаскиванием панелей, история undo/redo до 50 шагов и экспорт PNG.',
    tags: ['egui', 'tool', 'editor', 'effects', 'animation'],
    shot: 'pixesh', icon: 'pixesh',
    downloads: [
      { label: 'Windows', url: 'https://github.com/EnotCoder/pixesh/releases/download/0.2.4/pixesh-0.1.0-setup.exe', kind: 'windows' },
      { label: 'Linux',   url: 'https://github.com/EnotCoder/pixesh/releases/download/0.2.4/Pixesh-0.1.0-x86_64.AppImage', kind: 'linux' },
    ],
  },
  {
    name: 'FRGlib', full: 'Rust lib',
    lang: 'Rust', short: 'rs', bucket: 'Rust',
    stars: 2, forks: 0, license: 'MIT', pushed: '2026-11-07',
    desc: 'Легковесная Rust-обвязка над SDL3: управление окнами, рендерер, обработка событий, тайловые карты, камера и базовая UI-система (кнопки, слайдеры, кеш текста). Минимум зависимостей, поддержка пиксель-арта и встроенный загрузчик текстур.',
    tags: ['sdl3', 'graphics', 'gamedev', 'ui'],
    shot: 'frglib', icon: 'frglib',
  },
  {
    name: 'gomit', full: 'Gomit Engine',
    lang: 'C++', short: 'c++', bucket: 'C++',
    stars: 1, forks: 0, license: 'MIT', pushed: '2026-09-24',
    desc: 'Gomit Engine — форк Godot: кроссплатформенный движок для 2D и 3D игр с единым интерфейсом. Собирается через SCons, тянет GLM и работает поверх X11/Wayland.',
    tags: ['gamedev', 'engine', 'fork', 'scons'],
    icon: 'gomit',
  },
  {
    name: 'ryng', full: null,
    lang: 'Rust', short: 'rs', bucket: 'Rust',
    stars: 0, forks: 0, license: null, pushed: '2026-09-25',
    desc: 'Прототип игры на проверку реакции: Bevy 0.19 и Rust 2024. Главное меню, переходы между сценами через States, анимации кнопок, масштабируемый спрайтовый фон и автоматический деспавн сущностей при выходе из сцены.',
    tags: ['bevy', 'prototype', 'states', 'gamedev'],
    shot: 'ryng', icon: 'ryng',
  },
  {
    name: 'Granny-clicker', full: null,
    lang: 'GDScript', short: 'gd', bucket: 'GDScript',
    stars: 1, forks: 0, license: 'MIT', pushed: '2026-09-23',
    desc: '2D-кликер для Яндекс Игр на Godot 4.7: клики, апгрейды, престиж и достижения. Плюс мини-игры — паутина ×2, бешеный дедушка ×2.5 и казино-медвежонок. Облачные сейвы через Player API, rewarded-реклама, офлайн-фолбэк на ПК.',
    tags: ['godot', 'clicker', 'yandex', 'monetize'],
    shot: 'granny', icon: 'granny',
  },
  {
    name: 'game_wgpu', full: 'TMV Alpha',
    lang: 'Rust', short: 'rs', bucket: 'Rust',
    stars: 2, forks: 0, license: null, pushed: '2026-08-02',
    desc: 'Просмотрщик 3D-моделей на wgpu: OBJ, glTF/glb и бинарный STL с автоопределением по расширению. Орбитальная камера, тёмный UI в стиле Blender с FPS, сетка на плоскости XZ, вращение и перенос моделей.',
    tags: ['wgpu', '3d', 'viewer', 'gltf'],
    shot: 'frglib',
  },
  {
    name: 'BadCheff', full: null,
    lang: 'GDScript', short: 'gd', bucket: 'GDScript',
    stars: 1, forks: 0, license: 'MIT', pushed: '2026-09-19',
    desc: 'Декомпилированные исходники Android-игры BadCheff на Godot: ресурсы, манифест и smali из Apktool, восстановленные Java-источники из jadx. Логика игры лежит в Godot-проекте внутри res/assets.',
    tags: ['reverse-engineering', 'apktool', 'jadx', 'godot'],
    shot: 'badcheff', icon: 'badcheff',
  },
  {
    name: 'MyArch', full: 'Rofi launcher',
    lang: 'Rasi', short: 'ra', bucket: 'other',
    stars: 0, forks: 0, license: null, pushed: '2026-09-18',
    desc: 'Лаунчер для Super+D в связке bspwm + sxhkd: тема rofi в палитре Catppuccin Mocha, сетка 4×4 с иконками Papirus, fuzzy-поиск с историей и переключатель режимов drun / run / window.',
    tags: ['linux', 'bspwm', 'sxhkd', 'rofi'],
  },
  {
    name: 'ltm_list', full: null,
    lang: 'Python', short: 'py', bucket: 'Python',
    stars: 2, forks: 0, license: null, pushed: '2026-07-23',
    desc: 'Набор CLI-утилит для повседневных задач. dvi качает видео и картинки с YouTube, VK, TikTok, Instagram и 1800+ площадок прямо в ~/Videos, dins рекурсивно ищет файл по имени. Ставится одним install.sh.',
    tags: ['cli', 'python', 'yt-dlp', 'scripts'],
    shot: 'ltm_list', icon: 'ltm_list',
    downloads: [
      { label: 'Скачать', url: 'https://github.com/EnotCoder/ltm_list/releases/download/1.2/ltm_list.zip', kind: 'archive' },
    ],
  },
  {
    name: 'Flappy-GL', full: null,
    lang: 'C++', short: 'c++', bucket: 'C++',
    stars: 1, forks: 0, license: null, pushed: '2026-02-15',
    desc: 'Клон Flappy Bird на голом OpenGL: свой шейдер, класс спрайта на stb_image, текст и прямоугольники отрисовываются вручную. Вендорнутый GLM, сборка через Makefile.',
    tags: ['opengl', 'game', 'glfw', 'glm'],
    shot: 'flappy_gl', icon: 'flappy_gl',
  },
  {
    name: 'my_friend_is_fgoty', full: null,
    lang: 'GDScript', short: 'gd', bucket: 'GDScript',
    stars: 2, forks: 0, license: null, pushed: '2026-11-02',
    desc: '3D game',
    tags: ['godot', '3d', 'gamedev'],
    shot: 'mfif', icon: 'mfif',
  },
];

/* ═══════════════════════════════════════════════════════════
   ГАЛЕРЕЯ
   Файлы лежат в assets/pictures/.
   ═══════════════════════════════════════════════════════════ */
const GALLERY = [
  {
    src: 'assets/pictures/picture_one.webp',
    w: 1400, h: 1895,
    title: 'Енот в рыцарских доспехах',
    note: 'Художественный портрет, 1078 × 1459',
  },
  {
    src: 'assets/pictures/picture_two.webp',
    w: 1400, h: 1291,
    title: 'Адмирал енот',
    note: 'Мундир с орденом, 1306 × 1204',
  },
];

const HABR = [
  {
    title: 'Как связать Rust с Lua с помощью mlua',
    url: 'https://habr.com/ru/articles/1117498/',
    date: '2026-12-08',
    img: 'https://habrastorage.org/extt/ae/d2/97/aed2978cff102bc6b2193ff28fbf2191.png',
    desc: 'Как добавить Lua-логику в проект на Rust: разбираем mlua, зачем встраивать скрипты, как изолировать окружение и менять поведение игры без пересборки.',
    tags: ['Rust', 'Lua', 'mlua'],
  },
  {
    title: 'Как я собрал 3D-сцену из любимого хоррора в Blender: ошибки, материалы и свет',
    url: 'https://habr.com/ru/articles/1116252/',
    date: '2026-12-05',
    img: 'https://habrastorage.org/extt/21/96/d4/2196d486a95f1077b4082c4d0a5650f3.png',
    desc: 'Как из одного кубика в Blender собрать жуткую 3D-сцену по мотивам Little Nightmares: ошибки, материалы, свет и выводы по ходу работы.',
    tags: ['3D-графика', 'Blender', 'Python', '3D'],
  },
  {
    title: 'CYS: маленький магазин на собственном движке',
    url: 'https://habr.com/ru/articles/1113462/',
    date: '2026-11-28',
    img: 'https://habrastorage.org/extt/22/8c/95/228c9504a437efb0fbcc4166d321e8ce.png',
    desc: 'Как простая идея для игры превратилась в проект на 10 000 строк кода: неудача в первой попытке, успех во второй и полгода разработки.',
    tags: ['Rust', 'Lua', 'gamedev'],
  },
  {
    title: 'Blockbench: не всё же моделить в Blender',
    url: 'https://habr.com/ru/articles/1111898/',
    date: '2026-11-24',
    img: 'https://habrastorage.org/extt/21/1a/a4/211aa4d843c6e59dd76c09b3fe889258.png',
    desc: 'Как Blockbench помогает создавать лоу-поли модели с пиксельными текстурами, в том числе в стиле Minecraft, и почему это удобно.',
    tags: ['3D-графика', 'Blockbench', '3D'],
  },
  {
    title: 'Lua: недооценённый гений среди языков',
    url: 'https://habr.com/ru/articles/1110484/',
    date: '2026-11-20',
    img: 'https://habrastorage.org/extt/9c/45/51/9c45516497360210dbf0ac816f8c5183.png',
    desc: 'Разбираю Lua как скриптовый язык для встраивания и самостоятельных программ: сильные стороны, ограничения и место среди других языков.',
    tags: ['Lua', 'Rust', 'Python'],
  },
  {
    title: 'Мой набор программ: собираю полезный софт в репозитории ltm_list',
    url: 'https://habr.com/ru/articles/1109650/',
    date: '2026-11-19',
    img: 'https://habrastorage.org/extt/70/e7/af/70e7af35e2f421c824ded0b73ebfcf61.png',
    desc: 'Рассказываю про свой набор полезных программ на Python и Lua, собранных в репозитории ltm_list: что там есть и чем это может быть полезно.',
    tags: ['Python', 'Lua', 'Linux'],
  },
  {
    title: 'Создал свой графический редактор из кода и палок (Pixesh)',
    url: 'https://habr.com/ru/articles/1108496/',
    date: '2026-11-16',
    img: 'https://habrastorage.org/extt/19/76/c5/1976c5b8323a78d2ce258b8b334443cc.png',
    desc: 'Как шуточный промпт про простой редактор пиксель-арта на Rust превратился в Pixesh — один из моих самых масштабных проектов за четыре месяца разработки.',
    tags: ['Rust', 'Pixesh', 'pixel-art'],
  },
  {
    title: 'Как я написал библиотеку для игр на Rust, а затем — 3D-движок для неё',
    url: 'https://habr.com/ru/articles/1107840/',
    date: '2026-11-14',
    img: 'https://habrastorage.org/extt/99/0a/34/990a348bd8d1917d5c939b60b9ddd861.png',
    desc: 'История о том, как я пришёл к созданию собственной библиотеки для игр на Rust, а затем написал 3D-движок для неё.',
    tags: ['Rust', '3D-графика', 'Frglib'],
  },
];

const TECH_MARQUEE = [
  'Rust', 'wgpu', 'Bevy', 'winit', 'specs', 'egui', 'mlua', 'Lua',
  'Godot', 'GDScript', 'C++', 'OpenGL', 'GLM', 'SCons', 'Python', 'yt-dlp',
  'bspwm', 'sxhkd', 'rofi', 'Catppuccin', 'Vulkan', 'Apktool',
];
