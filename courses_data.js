// ============================================================
// ДАННЫЕ КУРСОВ CODIM.ONLINE
// Источник: https://lesson.codim.online / codim.online
// ============================================================

const CATEGORIES = [
  { id: "all",      label: "Все курсы",        emoji: "🎓" },
  { id: "junior",   label: "Малышам 5–7 лет",  emoji: "🧸" },
  { id: "scratch",  label: "Scratch",           emoji: "🐱" },
  { id: "minecraft",label: "Minecraft",         emoji: "⛏️" },
  { id: "roblox",   label: "Roblox",            emoji: "🎮" },
  { id: "python",   label: "Python",            emoji: "🐍" },
  { id: "web",      label: "Web-разработка",    emoji: "🌐" },
];

const COURSES = [
  // ─── ДЛЯ МАЛЫШЕЙ (5–7 лет) ────────────────────────────────
  {
    id: "scratchjr",
    category: "junior",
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
    category: "junior",
    title: "Minecraft Junior",
    subtitle: "Логические задачи в Minecraft",
    age: "5–7 лет",
    lessons: 16,
    emoji: "⛏️",
    color: "#66BB6A",
    badge: null,
    description:
      "Ребёнок решает логические задачи в мире Minecraft и программирует черепашку для прохождения 3D-лабиринтов. Знакомство с алгоритмами и циклами через любимую игру.",
    skills: ["Линейные алгоритмы", "Циклы и условия", "Пространственное мышление", "Основы Code.org"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней (4 курса)", highlight: false },
      { name: "PRO",      price: "10 990 ₽", oldPrice: "13 980 ₽", duration: "160 дней", highlight: true, badge: "−21%" },
      { name: "Zoom",     price: "по запросу", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/35104782",
    signupUrl: "https://codim.online/minecraftjr#registration",
    infoUrl: "https://codim.online/minecraftjr",
  },

  // ─── SCRATCH (7–13 лет) ────────────────────────────────────
  {
    id: "scratch1",
    category: "scratch",
    title: "Scratch Level 1",
    subtitle: "Стартовый курс программирования",
    age: "7–8 лет",
    lessons: 32,
    emoji: "🟡",
    color: "#FFA726",
    badge: null,
    description:
      "Стартовый курс для тех, кто впервые пробует программирование. Дети создают игры, мультфильмы и анимации. Работают с циклами и условиями — без координат и сложной математики.",
    skills: ["Создание игр и анимаций", "Циклы и условия", "Алгоритмическое мышление", "Творческие проекты"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 500 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/567829098",
    signupUrl: "https://codim.online/scratch#registration",
    infoUrl: "https://codim.online/scratch",
  },
  {
    id: "scratch2",
    category: "scratch",
    title: "Scratch Level 2",
    subtitle: "Продолжение — сложная логика",
    age: "9–10 лет",
    lessons: 32,
    emoji: "🟠",
    color: "#FF7043",
    badge: null,
    description:
      "Продолжение курса для тех, кто уже знаком со Scratch. Добавляем координатную плоскость, переменные, логические операторы и функции. Создаём более сложные проекты.",
    skills: ["Координатная плоскость", "Переменные и операторы", "Функции и события", "Сложная логика"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 500 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/652143767",
    signupUrl: "https://codim.online/scratch#registration",
    infoUrl: "https://codim.online/scratch",
  },
  {
    id: "scratch-travel",
    category: "scratch",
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
    skills: ["Scratch + английский язык", "География и культура", "Программные конструкции", "Интерактивные задания"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 500 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/195941430",
    signupUrl: "https://codim.online/scratch#registration",
    infoUrl: "https://codim.online/scratch",
  },
  {
    id: "scratch-math",
    category: "scratch",
    title: "Scratch: Наглядная математика",
    subtitle: "Программирование + школьная математика",
    age: "8–10 лет",
    lessons: 50,
    emoji: "📐",
    color: "#5C6BC0",
    badge: "БОЛЬШОЙ",
    badgeColor: "#5C6BC0",
    description:
      "Программирование + математика = легко! Ребёнок осваивает школьные темы (проценты, координаты, отрицательные числа) через практику в Scratch. Идеален для повышения успеваемости.",
    skills: ["Школьная математика", "Проценты и координаты", "Отрицательные числа", "50 уроков практики"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 500 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/594957266",
    signupUrl: "https://codim.online/scratch#registration",
    infoUrl: "https://codim.online/scratch",
  },

  // ─── MINECRAFT (7–13 лет) ──────────────────────────────────
  {
    id: "minecraft",
    category: "minecraft",
    title: "Minecraft",
    subtitle: "Программирование в любимой игре",
    age: "7–13 лет",
    lessons: 32,
    emoji: "⛏️",
    color: "#66BB6A",
    badge: "ХИТ",
    badgeColor: "#66BB6A",
    description:
      "Программируем робота-черепашку, которая строит, копает и сражается! Ребёнок не просто играет, а изучает настоящие алгоритмы, циклы, условия и переменные в любимой среде.",
    skills: ["Алгоритмы и циклы", "Переменные и условия", "Инженерное мышление", "32 увлекательных проекта"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 000 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/245911461",
    signupUrl: "https://codim.online/minecraft#registration",
    infoUrl: "https://codim.online/minecraft",
  },

  // ─── ROBLOX (9+ лет) ───────────────────────────────────────
  {
    id: "roblox",
    category: "roblox",
    title: "Roblox Studio",
    subtitle: "3D-игры на языке Lua",
    age: "9+ лет",
    lessons: 35,
    emoji: "🎮",
    color: "#EF5350",
    badge: "ПОПУЛЯРНЫЙ",
    badgeColor: "#EF5350",
    description:
      "Создаём трёхмерные игры в Roblox Studio и программируем на языке Lua — одном из популярных языков в игровой индустрии. В финале — собственная многопользовательская игра.",
    skills: ["Язык программирования Lua", "3D-моделирование и объекты", "Многопользовательские игры", "Публикация в Roblox"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 000 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/432370760",
    signupUrl: "https://codim.online/roblox#registration",
    infoUrl: "https://codim.online/roblox",
  },

  // ─── PYTHON (9+ лет) ───────────────────────────────────────
  {
    id: "python1",
    category: "python",
    title: "Python Level 1",
    subtitle: "Настоящий язык программирования",
    age: "9+ лет",
    lessons: 32,
    emoji: "🐍",
    color: "#3F51B5",
    badge: null,
    description:
      "Python — настоящий «взрослый» язык программирования. Начинаем с азов, поэтому разобраться смогут даже ученики начальных классов. Работаем на платформе Trinket — не требует установки.",
    skills: ["Типы данных и переменные", "Циклы и условия", "Модуль Turtle (рисование)", "Списки, словари, функции"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "19 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−29%" },
      { name: "Zoom",     price: "от 1 000 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/240471838",
    signupUrl: "https://codim.online/python#registration",
    infoUrl: "https://codim.online/python",
  },

  // ─── WEB-РАЗРАБОТКА (12+ лет) ─────────────────────────────
  {
    id: "web",
    category: "web",
    title: "Web-разработка",
    subtitle: "HTML • CSS • JavaScript",
    age: "12+ лет",
    lessons: 32,
    emoji: "🌐",
    color: "#0288D1",
    badge: null,
    description:
      "Создаём сайты с нуля без шаблонов! Курс подойдёт как детям, так и взрослым. Изучаем HTML, CSS и JavaScript — основу современной веб-разработки.",
    skills: ["HTML: структура страниц", "CSS: стили и анимации", "JavaScript: интерактивность", "Создание своего сайта"],
    tariffs: [
      { name: "Подписка", price: "6 990 ₽", duration: "30 дней", highlight: false },
      { name: "PRO",      price: "21 990 ₽", oldPrice: "27 960 ₽", duration: "240 дней", highlight: true, badge: "−21%" },
      { name: "Zoom",     price: "от 1 225 ₽", duration: "По расписанию", highlight: false },
    ],
    demoUrl: "https://codim.online/teach/control/stream/view/id/654038330",
    signupUrl: "https://codim.online/web#registration",
    infoUrl: "https://codim.online/web",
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

// Фильтр по категории
function filterByCategory(categoryId) {
  if (categoryId === "all") return COURSES;
  return COURSES.filter(c => c.category === categoryId);
}
