// ============================================================
// ДАННЫЕ КУРСОВ CODIM.ONLINE
// Источник: https://lesson.codim.online / codim.online
// ============================================================

const CATEGORIES = [
  { id: "hits",      label: "Хиты",         emoji: "🔥" },
  { id: "preschool", label: "Дошкольники",  emoji: "🌟" },
  { id: "school",    label: "Школьники",    emoji: "🚀" },
  { id: "all",       label: "Все курсы",    emoji: "🎓" },
];

const COURSES = [
  // ─── ДОШКОЛЬНИКИ (5–7 лет) ────────────────────────────────
  {
    id: "scratchjr",
    categories: ["preschool", "all"],
    title: "Scratch Junior",
    subtitle: "Первое программирование для малышей",
    age: "5–7 лет",
    lessons: 32,
    emoji: "🐱",
    color: "#FF7043",
    badge: "ХИТ",
    badgeColor: "#FF7043",
    description:
      "Scratch Junior — отличный старт для подготовки к школе. Дети создают игры, мультфильмы и интерактивные истории с помощью цветных блоков. Курс подходит даже тем, кто ещё не умеет читать.",
    skills: ["Алгоритмы и циклы", "Создание игр и мультфильмов", "Рисование в редакторе", "Математика: +, −, ×"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 500 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/246490381",
    signupUrl: "https://codim.online/scratchjr#registration",
    infoUrl: "https://codim.online/scratchjr",
  },
  {
    id: "minecraftjr",
    categories: ["preschool", "all"],
    title: "Minecraft Junior",
    subtitle: "Логические задачи в Minecraft",
    age: "5–7 лет",
    lessons: 16,
    emoji: "⛏️",
    color: "#66BB6A",
    badge: null,
    description:
      "Ребёнок решает логические задачи в мире Minecraft и программирует черепашку для прохождения 3D-лабиринтов. Знакомство с алгоритмами и циклами через любимую игру.",
    skills: ["Линейные алгоритмы", "Циклы и условия", "Пространственное мышление", "Логические задачи"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней (4 курса)", highlight: false },
      { name: "PRO",      price: "10 990 ₽", oldPrice: "13 980 ₽", duration: "160 дней", highlight: true, badge: "−21%" },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/245911461",
    signupUrl: "https://codim.online/minecraft#registration",
    infoUrl: "https://codim.online/minecraft",
  },

  // ─── SCRATCH (7–13 лет) ────────────────────────────────────
  {
    id: "scratch1",
    categories: ["hits", "school", "all"],
    title: "Scratch Level 1",
    subtitle: "Стартовый курс программирования",
    age: "7–8 лет",
    lessons: 32,
    emoji: "🟡",
    color: "#FFA726",
    badge: "ХИТ",
    badgeColor: "#FFA726",
    description:
      "Стартовый курс для тех, кто впервые пробует программирование. Дети создают игры, мультфильмы и анимации. Работают с циклами и условиями — без координат и сложной математики.",
    skills: ["Создание игр и анимаций", "Циклы и условия", "Алгоритмическое мышление", "Творческие проекты"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 600 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/567829098",
    signupUrl: "https://codim.online/scratch_1#registration",
    infoUrl: "https://codim.online/scratch_1",
  },
  {
    id: "scratch2",
    categories: ["school", "all"],
    title: "Scratch Level 2",
    subtitle: "Продолжение — сложная логика",
    age: "9–10 лет",
    lessons: 32,
    emoji: "🟠",
    color: "#FF7043",
    badge: null,
    description:
      "Продолжение для тех, кто знаком со Scratch. Добавляем координатную плоскость, переменные, логические операторы и функции. Создаём более сложные игры и интерактивные проекты.",
    skills: ["Координатная плоскость", "Переменные и операторы", "Функции и события", "Сложная логика"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 600 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/652143767",
    signupUrl: "https://codim.online/scratch_2#registration",
    infoUrl: "https://codim.online/scratch_2",
  },
  {
    id: "scratch-travel",
    categories: ["school", "all"],
    title: "Scratch: Большое путешествие",
    subtitle: "Программирование + 35 стран мира",
    age: "9–13 лет",
    lessons: 32,
    emoji: "🌍",
    color: "#26A69A",
    badge: "ОСОБЫЙ",
    badgeColor: "#26A69A",
    description:
      "Курс-экспедиция по 35 странам мира. Программирование на английском, география, культура, интерактивные задания. Подходит детям, которым интересно всё и сразу: код, мир и язык.",
    skills: ["Scratch + английский язык", "Программные конструкции", "35 стран и культур", "Интерактивные задания"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 600 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/195941430",
    signupUrl: "https://codim.online/scratch_3#registration",
    infoUrl: "https://codim.online/scratch_3",
  },
  {
    id: "scratch-math",
    categories: ["school", "all"],
    title: "Scratch: Наглядная математика",
    subtitle: "Программирование + школьная математика",
    age: "8–10 лет",
    lessons: 32,
    emoji: "📐",
    color: "#5C6BC0",
    badge: null,
    description:
      "Программирование + математика = легко! Ребёнок осваивает школьные темы (проценты, координаты, отрицательные числа) через практику в Scratch. Идеален для повышения успеваемости.",
    skills: ["Школьная математика", "Проценты и координаты", "Отрицательные числа", "Практика в Scratch"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/594957266",
    signupUrl: "https://codim.online/scratchHM#registration",
    infoUrl: "https://codim.online/scratchHM",
  },

  // ─── 3D / TINKERCAD (7–14 лет) ─────────────────────────────
  {
    id: "tinkercad",
    categories: ["school", "all"],
    title: "3D-моделирование",
    subtitle: "Создаём объёмные модели в Tinkercad",
    age: "7–14 лет",
    lessons: 32,
    emoji: "🖨️",
    color: "#FF6F00",
    badge: null,
    description:
      "Ребёнок учится создавать объёмные 3D-модели в онлайн-редакторе Tinkercad: машины, здания, персонажи, украшения. Готовые модели можно распечатать на 3D-принтере! Развивает пространственное мышление и интерес к инженерии.",
    skills: ["3D-проектирование в Tinkercad", "Работа с формами и материалами", "Пространственное мышление", "Основы инженерии и дизайна"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/717247449",
    signupUrl: "https://codim.online/3d#registration",
    infoUrl: "https://codim.online/3d",
  },

  // ─── MINECRAFT (7–13 лет) ──────────────────────────────────
  {
    id: "minecraft",
    categories: ["hits", "school", "all"],
    title: "Minecraft: блочное программирование",
    subtitle: "Программируем черепашку-робота",
    age: "7–13 лет",
    lessons: 32,
    emoji: "⛏️",
    color: "#66BB6A",
    badge: "ХИТ",
    badgeColor: "#66BB6A",
    description:
      "Программируем робота-черепашку с помощью блоков — строим мосты, лабиринты и 3D-конструкции в мире Minecraft. Ребёнок не просто играет, а изучает настоящие алгоритмы и циклы в любимой среде.",
    skills: ["Алгоритмы и циклы", "Переменные и условия", "Пространственное мышление", "32 увлекательных проекта"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 600 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/245911461",
    signupUrl: "https://codim.online/minecraft#registration",
    infoUrl: "https://codim.online/minecraft",
  },

  // ─── COSPACES (8–10 лет) ───────────────────────────────────
  {
    id: "cospaces",
    categories: ["hits", "school", "all"],
    title: "CoSpaces VR",
    subtitle: "Создаём 3D-миры и игры в VR",
    age: "8–10 лет",
    lessons: 32,
    emoji: "🥽",
    color: "#7B1FA2",
    badge: "ХИТ",
    badgeColor: "#7B1FA2",
    description:
      "Ребёнок создаёт 3D-миры, игры и анимации в виртуальной реальности! Программирует поведение персонажей с помощью блоков. Готовый проект можно просматривать в VR-очках — ребёнок буквально «погружается» в созданный им мир.",
    skills: ["3D-сцены и объекты", "Блочное программирование", "Анимация персонажей", "Просмотр в VR-очках"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 600 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/160082603",
    signupUrl: "https://codim.online/Cospaces#registration",
    infoUrl: "https://codim.online/Cospaces",
  },

  // ─── ROBLOX (9+ лет) ───────────────────────────────────────
  {
    id: "roblox",
    categories: ["hits", "school", "all"],
    title: "Roblox Studio",
    subtitle: "3D-игры на языке Lua",
    age: "9+ лет",
    lessons: 32,
    emoji: "🎮",
    color: "#EF5350",
    badge: "ПОПУЛЯРНЫЙ",
    badgeColor: "#EF5350",
    description:
      "Создаём трёхмерные игры в Roblox Studio и программируем на языке Lua — одном из популярных языков в игровой индустрии. В финале — собственная многопользовательская игра, опубликованная в Roblox.",
    skills: ["Язык программирования Lua", "3D-моделирование и объекты", "Многопользовательские игры", "Публикация в Roblox"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 600 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/245997376",
    signupUrl: "https://codim.online/roblox#registration",
    infoUrl: "https://codim.online/roblox",
  },

  // ─── PYTHON (9+ лет) ───────────────────────────────────────
  {
    id: "python1",
    categories: ["hits", "school", "all"],
    title: "Python Level 1",
    subtitle: "Настоящий язык программирования",
    age: "9+ лет",
    lessons: 32,
    emoji: "🐍",
    color: "#3F51B5",
    badge: "ХИТ",
    badgeColor: "#3F51B5",
    description:
      "Идеальный старт в мир программирования! Начинаем с блоков на Trinket, шаг за шагом переходим к настоящему Python-коду. Создаём игры, анимации и алгоритмы — без стресса и перегрузки.",
    skills: ["Типы данных и переменные", "Циклы и условия", "Модуль Turtle (рисование)", "Списки, словари, функции"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 600 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/240471838",
    signupUrl: "https://codim.online/python#registration",
    infoUrl: "https://codim.online/python",
  },
  {
    id: "python2",
    categories: ["school", "all"],
    title: "Python Level 2",
    subtitle: "Оконный интерфейс, API, tkinter",
    age: "10+ лет",
    lessons: 32,
    emoji: "🐍",
    color: "#1565C0",
    badge: null,
    description:
      "Продолжаем программировать по-взрослому! Создаём программы с оконным интерфейсом, кнопками и анимацией GIF. Работаем с API сайтов — получаем прогноз погоды, курсы валют, фото кошечек и данные NASA.",
    skills: ["tkinter и GUI-интерфейс", "Работа с API сайтов", "JSON и файлы", "Проекты: погода, QR-коды, NASA"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 600 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/745210336",
    signupUrl: "https://codim.online/python2#registration",
    infoUrl: "https://codim.online/python2",
  },
  {
    id: "python-minecraft",
    categories: ["school", "all"],
    title: "Python в Minecraft",
    subtitle: "Пишем код — управляем игровым миром",
    age: "10–13 лет",
    lessons: 32,
    emoji: "🏗️",
    color: "#2E7D32",
    badge: null,
    description:
      "Ребёнок пишет код на Python и управляет миром Minecraft: создаёт телепорты, запускает фейерверки, строит конструкции и мини-игры. Доступ к платформе Progkids включён в курс!",
    skills: ["Python-код в Minecraft", "Телепорты и фейерверки", "Автоматические постройки", "Мини-игры на Python"],
    tariffs: [
      { name: "Подписка", price: "7 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "22 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней + промокод", highlight: true, badge: "−17%" },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/245455310",
    signupUrl: "https://codim.online/pythonvm#registration",
    infoUrl: "https://codim.online/pythonvm",
  },
  {
    id: "pygame",
    categories: ["school", "all"],
    title: "Pygame",
    subtitle: "Создаём игры на Python",
    age: "11+ лет",
    lessons: 32,
    emoji: "🕹️",
    color: "#00838F",
    badge: null,
    description:
      "Осваиваем библиотеку Pygame на Python: создаём платформеры, аркады, игры с анимацией и звуком. Каждое занятие — шаг к собственному игровому проекту. Рекомендуем после Python Level 1.",
    skills: ["Библиотека Pygame", "Платформеры и аркады", "Анимация и звуки", "Полноценная игра в финале"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 700 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/245455310",
    signupUrl: "https://codim.online/pygame#registration",
    infoUrl: "https://codim.online/pygame",
  },

  // ─── ИИ (9+ лет) ───────────────────────────────────────────
  {
    id: "ai",
    categories: ["hits", "school", "all"],
    title: "ИИ просто",
    subtitle: "Нейросети и промт-инженерия",
    age: "9+ лет",
    lessons: 24,
    emoji: "🤖",
    color: "#AD1457",
    badge: "НОВИНКА",
    badgeColor: "#AD1457",
    description:
      "Учимся работать с нейросетями: создаём изображения, анимации, презентации и тексты с помощью ИИ. Осваиваем промт-инженерию — искусство правильно формулировать запросы. Подходит и взрослым!",
    skills: ["Популярные нейросети", "Создание изображений ИИ", "Промт-инженерия", "Практические AI-проекты"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "14 990 ₽", oldPrice: "21 960 ₽", duration: "240 дней", highlight: true, badge: "−32%" },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/933999792",
    signupUrl: "https://codim.online/ai#registration",
    infoUrl: "https://codim.online/ai",
  },

  // ─── TELEGRAM БОТЫ (13+ лет) ───────────────────────────────
  {
    id: "telegram-bot",
    categories: ["hits", "school", "all"],
    title: "Telegram-боты на Python",
    subtitle: "Создаём AI-ботов с нуля",
    age: "13+ лет",
    lessons: 8,
    emoji: "✈️",
    color: "#0288D1",
    badge: "ТРЕНД",
    badgeColor: "#0288D1",
    description:
      "Учимся создавать умных Telegram-ботов на Python: чат-ботов, помощников, мини-игры и сервисы с ИИ. Осваиваем API, логику диалогов и хранение данных. Навык уже можно монетизировать!",
    skills: ["Python + aiogram", "Команды и диалоги", "Интеграция с ChatGPT", "Готовый бот в Telegram"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "Zoom",     price: "от 1 700 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/934432479",
    signupUrl: "https://codim.online/tg_bot#registration",
    infoUrl: "https://codim.online/tg_bot",
  },

  // ─── WEB-РАЗРАБОТКА (12+ лет) ──────────────────────────────
  {
    id: "web",
    categories: ["school", "all"],
    title: "Web-разработка",
    subtitle: "HTML • CSS • JavaScript",
    age: "12+ лет",
    lessons: 32,
    emoji: "🌐",
    color: "#0277BD",
    badge: null,
    description:
      "Создаём сайты с нуля без шаблонов! 4 модуля: HTML-структура, CSS-дизайн, JavaScript-интерактивность. В финале — личный сайт в интернете, созданный своими руками. Подходит также взрослым.",
    skills: ["HTML: структура страниц", "CSS: стили и анимации", "JavaScript: интерактивность", "Сайт в интернете"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "21 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−21%" },
      { name: "Zoom",     price: "от 1 700 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/654038334",
    signupUrl: "https://codim.online/web#registration",
    infoUrl: "https://codim.online/web",
  },

  // ─── APP INVENTOR (10+ лет) ────────────────────────────────
  {
    id: "appinventor",
    categories: ["school", "all"],
    title: "AppInventor",
    subtitle: "Мобильные приложения для Android",
    age: "10+ лет",
    lessons: 16,
    emoji: "📱",
    color: "#F57C00",
    badge: null,
    description:
      "Ребёнок создаёт собственные мобильные приложения для Android: калькуляторы, мини-игры, чаты, будильники. Программирование в визуальном редакторе доступно без опыта. Результат — приложение на телефоне!",
    skills: ["Визуальный редактор блоков", "Приложения для Android", "Кнопки, поля ввода, списки", "Готовое приложение на смартфон"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "11 990 ₽", oldPrice: "15 960 ₽", duration: "240 дней", highlight: true, badge: "−25%" },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/278739597",
    signupUrl: "https://codim.online/appinventor#registration",
    infoUrl: "https://codim.online/appinventor",
  },

  // ─── ARDUINO (10+ лет) ─────────────────────────────────────
  {
    id: "arduino",
    categories: ["school", "all"],
    title: "Arduino: Робототехника",
    subtitle: "Электроника и роботы на C++",
    age: "10+ лет",
    lessons: 32,
    emoji: "⚡",
    color: "#00838F",
    badge: null,
    description:
      "Погружение в мир робототехники! Начинаем с Tinkercad онлайн, переходим к реальным электронным компонентам, затем собираем и программируем робота для соревнований. Язык программирования — C++.",
    skills: ["Программирование на C++", "Датчики: свет, температура, звук", "Сборка реального робота", "Подготовка к соревнованиям"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "27 990 ₽", duration: "240 дней + 🤖 робот в подарок", highlight: true, badge: "🎁" },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/130440314",
    signupUrl: "https://codim.online/arduino#registration",
    infoUrl: "https://codim.online/arduino",
  },

  // ─── JAVA (12+ лет) ────────────────────────────────────────
  {
    id: "java",
    categories: ["school", "all"],
    title: "Java",
    subtitle: "Объектно-ориентированное программирование",
    age: "12+ лет",
    lessons: 32,
    emoji: "☕",
    color: "#E65100",
    badge: null,
    description:
      "Осваиваем один из самых популярных языков мира. Учимся работать с переменными, циклами, массивами, классами и объектами. Java — основа Android-разработки, банковских систем и корпоративных приложений.",
    skills: ["ООП: классы и объекты", "Массивы и структуры данных", "Консольные программы", "База для Android-разработки"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "21 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−21%" },
      { name: "Zoom",     price: "от 1 700 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/680288877",
    signupUrl: "https://codim.online/java#registration",
    infoUrl: "https://codim.online/java",
  },

  // ─── UNITY (11+ лет) ───────────────────────────────────────
  {
    id: "unity-blocks",
    categories: ["school", "all"],
    title: "Unity: Блоки",
    subtitle: "Первые шаги в геймдеве",
    age: "11+ лет",
    lessons: 16,
    emoji: "🎯",
    color: "#455A64",
    badge: null,
    description:
      "Первые шаги в профессиональном геймдеве на движке Unity! Начинаем с блочного программирования, создаём игры, в конце делаем первые шаги в C#. После курса можно переходить к Unity C#.",
    skills: ["Движок Unity", "Блочное программирование", "Игровая механика", "Введение в C#"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "12 990 ₽", oldPrice: "15 960 ₽", duration: "240 дней", highlight: true, badge: "−19%" },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/654031861",
    signupUrl: "https://codim.online/Unity#registration",
    infoUrl: "https://codim.online/Unity",
  },
  {
    id: "unity-csharp",
    categories: ["school", "all"],
    title: "Unity: C#",
    subtitle: "Профессиональная разработка игр",
    age: "13+ лет",
    lessons: 32,
    emoji: "🎯",
    color: "#37474F",
    badge: null,
    description:
      "Создаём полноценные 2D и 3D-игры на Unity с кодом на C#. Управляем анимацией, объектами, звуками и логикой. Проходим весь цикл: от идеи до готового игрового проекта. Продолжение курса Unity Блоки.",
    skills: ["Язык C# на Unity", "2D и 3D-игры", "Анимация, физика, звуки", "Полный цикл разработки игры"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "21 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−21%" },
      { name: "Zoom",     price: "от 1 700 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/415678083",
    signupUrl: "https://codim.online/Unity_2#registration",
    infoUrl: "https://codim.online/Unity_2",
  },
];

// Глобальный поиск по всем курсам
function searchCourses(query) {
  if (!query) return COURSES;
  const q = query.toLowerCase();
  return COURSES.filter(c =>
    c.title.toLowerCase().includes(q) ||
    c.subtitle.toLowerCase().includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.age.toLowerCase().includes(q) ||
    c.skills.some(s => s.toLowerCase().includes(q))
  );
}

// Фильтр по категории (categories — массив)
function filterByCategory(categoryId) {
  if (categoryId === "all") return COURSES;
  return COURSES.filter(c => c.categories.includes(categoryId));
}
