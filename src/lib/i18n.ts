export type Locale = "ru" | "uz" | "en";

export const LOCALES: Locale[] = ["ru", "uz", "en"];
export const DEFAULT_LOCALE: Locale = "ru";

export const SITE_CONFIG = {
  brandName: "Tolmas.dev",
  authorName: {
    ru: "Толмасбек Муртазоев",
    uz: "Tolmasbek Murtazoyev",
    en: "Tolmasbek Murtazoev",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://tolmas.uz",
  email: "tolmasofficial@gmail.com",
  telegramUsername: "tolmas_prvt",
  telegramUrl: "https://t.me/tolmas_prvt",
  githubUrl: "https://github.com/tolmas07",
  instagramUrl: "https://www.instagram.com/tolmas_prvt/",
  kworkUrl: "https://kwork.ru/user/tolmas",
  portfolioOldUrl: "https://tolmas07.github.io/",
  location: {
    ru: "Ташкент, Узбекистан • Работаю по всему СНГ и миру",
    uz: "Toshkent, O‘zbekiston • MDH va butun dunyo bo‘ylab",
    en: "Tashkent, Uzbekistan • Working across CIS & Worldwide",
  },
};

export function getLocalePath(locale: Locale, path = ""): string {
  const cleanPath = path.startsWith("/") ? path : path ? `/${path}` : "";
  if (locale === "ru") {
    return cleanPath || "/";
  }
  return `/${locale}${cleanPath}`;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    services: string;
    calculator: string;
    portfolio: string;
    process: string;
    about: string;
    blog: string;
    faq: string;
    cta: string;
  };
  hero: {
    badge: string;
    h1Start: string;
    h1Accent: string;
    h1End: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustNote: string;
    stats: { value: string; label: string }[];
    terminalTitle: string;
    terminalLines: { cmd: string; out: string }[];
  };
  services: {
    tag: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    fromLabel: string;
    orderBtn: string;
    items: {
      id: string;
      name: string;
      price: number;
      timeline: string;
      description: string;
      popular?: boolean;
      features: string[];
    }[];
  };
  calculator: {
    tag: string;
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    types: { id: string; label: string; basePrice: number; baseDays: number }[];
    addons: { id: string; label: string; price: number; days: number }[];
    urgencies: { id: string; label: string; multiplier: number; daysFactor: number }[];
    summaryTitle: string;
    estimatedPrice: string;
    estimatedTime: string;
    daysUnit: string;
    includesNote: string;
    btnOrderForm: string;
    btnTelegram: string;
    briefPrefix: string;
  };
  portfolio: {
    tag: string;
    title: string;
    subtitle: string;
    filters: { id: string; label: string }[];
    viewCode: string;
    orderSimilar: string;
  };
  vibe: {
    tag: string;
    title: string;
    subtitle: string;
    tableHeaders: [string, string, string, string];
    comparison: {
      metric: string;
      agency: string;
      freelance: string;
      tolmas: string;
    }[];
    processTitle: string;
    steps: { num: string; title: string; desc: string }[];
  };
  about: {
    tag: string;
    title: string;
    bio: string;
    highlights: { title: string; desc: string }[];
    testimonialsTitle: string;
    testimonials: {
      name: string;
      role: string;
      text: string;
      result: string;
    }[];
  };
  blog: {
    tag: string;
    title: string;
    subtitle: string;
    readMore: string;
    backToHome: string;
    minRead: string;
  };
  seoBlock: {
    tag: string;
    title: string;
    paragraphs: string[];
    keywordsTitle: string;
    keywordsList: string[];
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  contact: {
    tag: string;
    title: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    projectLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successDesc: string;
    openTelegramNow: string;
    errorMsg: string;
    directTitle: string;
    directDesc: string;
    responseTime: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    servicesTitle: string;
    contactsTitle: string;
    rights: string;
    geoNote: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  ru: {
    meta: {
      title: "Создание сайтов в Ташкенте и СНГ под ключ | Толмасбек Муртазоев — AI & Vibe Coding",
      description:
        "Профессиональная разработка сайтов под ключ в Ташкенте, Узбекистане и по всему СНГ. Лендинги от $290, корпоративные сайты, интернет-магазины и веб-приложения в 3 раза быстрее агентств благодаря AI & Vibe Coding. 98+ PageSpeed и SEO-оптимизация для ТОП-1 Google и Яндекс.",
      keywords: [
        "создание сайтов в Ташкенте",
        "разработка сайтов Узбекистан",
        "заказать сайт под ключ Ташкент",
        "создание лендинга цена",
        "веб-разработчик Ташкент",
        "интернет-магазин под ключ Узбекистан",
        "вайб кодинг разработка сайтов",
        "Next.js разработчик СНГ",
        "SEO продвижение сайтов Ташкент",
        "Толмасбек Муртазоев",
      ],
    },
    nav: {
      services: "Услуги и цены",
      calculator: "Калькулятор",
      portfolio: "Кейсы",
      process: "Vibe Coding",
      about: "Обо мне",
      blog: "SEO-Блог",
      faq: "FAQ",
      cta: "Заказать сайт",
    },
    hero: {
      badge: "Доступен для новых проектов • Ташкент & СНГ",
      h1Start: "Создаю сайты, которые ",
      h1Accent: "приводят клиентов",
      h1End: " — в 3× быстрее агентств",
      subtitle:
        "Объединяю инженерный опыт Full-Stack разработчика (Next.js, React, Node.js) с технологиями AI & Vibe Coding. Запускаю быстрые, SEO-оптимизированные сайты под ключ от $290 за 3–10 дней.",
      ctaPrimary: "Рассчитать стоимость",
      ctaSecondary: "Написать в Telegram",
      trustNote: "Бесплатный прототип первого экрана и аудит задачи за 24 часа",
      stats: [
        { value: "4+ года", label: "Коммерческого опыта" },
        { value: "100+", label: "Довольных клиентов" },
        { value: "98–100", label: "Google PageSpeed" },
        { value: "от 3 дней", label: "Запуск под ключ" },
      ],
      terminalTitle: "tolmas-vibe-engine.ts — Production Ready",
      terminalLines: [
        { cmd: "npx create-client-growth --market=UZ,CIS", out: "✓ Архитектура Next.js + SSR + SEO готова" },
        { cmd: "vibe-build --design=premium --speed=3x", out: "✓ Адаптивный UI/UX + конверсионный калькулятор" },
        { cmd: "seo-boost --schema=LocalBusiness,FAQ --hreflang=ru,uz,en", out: "✓ Индексация Google & Яндекс: 100/100" },
        { cmd: "deploy --leads=telegram-bot,email", out: "🚀 Сайт в продакшене и принимает заявки!" },
      ],
    },
    services: {
      tag: "Прозрачные тарифы в USD",
      title: "Решения под любой масштаб бизнеса",
      subtitle:
        "Фиксированная цена до старта, чистый код без конструкторов-костылей и полная готовность к рекламе и SEO-продвижению.",
      popularBadge: "Хит для бизнеса",
      fromLabel: "от",
      orderBtn: "Выбрать тариф",
      items: [
        {
          id: "landing",
          name: "Лендинг / Старт",
          price: 290,
          timeline: "3–5 дней",
          description: "Продающая одностраничная площадка под запуск рекламы в Google, Яндекс и Instagram.",
          features: [
            "Уникальный дизайн с высокой конверсией",
            "Адаптация под мобильные и планшеты",
            "Заявки мгновенно в Telegram-бот + Email",
            "Базовая SEO-оптимизация и PageSpeed 95+",
            "Подключение домена .uz / .com и SSL",
          ],
        },
        {
          id: "corporate",
          name: "Корпоративный сайт",
          price: 590,
          timeline: "7–10 дней",
          popular: true,
          description: "Многостраничный сайт компании для стабильного потока органических заявок из поиска.",
          features: [
            "До 8–10 страниц (Услуги, Кейсы, Блог, Контакты)",
            "Мультиязычность RU / UZ / EN с hreflang",
            "Глубокое SEO: Schema.org, Sitemap, мета-теги",
            "Интерактивный калькулятор или квиз-форма",
            "Интеграция CRM, Telegram-уведомлений и аналитики",
          ],
        },
        {
          id: "ecommerce",
          name: "Интернет-магазин",
          price: 890,
          timeline: "10–14 дней",
          description: "Быстрый E-Commerce с каталогом, фильтрами, корзиной и приёмом онлайн-оплаты.",
          features: [
            "Удобный каталог, фильтры, поиск и корзина",
            "Интеграция оплаты (Payme, Click, Uzum, Stripe)",
            "Админ-панель для управления товарами и заказами",
            "Уведомления о заказах в Telegram-канал",
            "SEO-структура карточек товаров и категорий",
          ],
        },
        {
          id: "webapp",
          name: "Веб-приложение / MVP",
          price: 1200,
          timeline: "от 14 дней",
          description: "Личные кабинеты, CRM, SaaS-сервисы и AI-инструменты с бэкендом и базой данных.",
          features: [
            "Архитектура на Next.js, React, Node.js, PostgreSQL",
            "Авторизация, роли пользователей, личный кабинет",
            "Интеграция AI / LLM API (OpenAI, Gemini, Claude)",
            "REST API, WebSockets, Telegram Mini Apps",
            "Тестирование, документация и техподдержка",
          ],
        },
      ],
    },
    calculator: {
      tag: "Интерактивный расчёт",
      title: "Узнайте стоимость и сроки вашего сайта за 30 секунд",
      subtitle:
        "Соберите нужную конфигурацию — и отправьте готовый бриф напрямую мне в Telegram или через форму на сайте.",
      step1: "1. Тип проекта",
      step2: "2. Дополнительные модули",
      step3: "3. Срочность запуска",
      types: [
        { id: "landing", label: "Лендинг (Продающий)", basePrice: 290, baseDays: 4 },
        { id: "corporate", label: "Корпоративный сайт", basePrice: 590, baseDays: 8 },
        { id: "ecommerce", label: "Интернет-магазин", basePrice: 890, baseDays: 12 },
        { id: "webapp", label: "Веб-приложение / SaaS", basePrice: 1200, baseDays: 16 },
        { id: "redesign", label: "Редизайн / Ускорение", basePrice: 250, baseDays: 4 },
      ],
      addons: [
        { id: "seo_pro", label: "Расширенное SEO (ТОП Google & Яндекс)", price: 140, days: 2 },
        { id: "multilang", label: "Мультиязычность (RU / UZ / EN)", price: 120, days: 2 },
        { id: "tg_bot", label: "Telegram-бот для приёма заявок", price: 80, days: 1 },
        { id: "payments", label: "Онлайн-оплата (Payme / Click / Stripe)", price: 160, days: 2 },
        { id: "cms", label: "Админ-панель (CMS) для контента", price: 150, days: 2 },
        { id: "ai_chat", label: "AI-консультант на сайт (GPT/Gemini)", price: 180, days: 2 },
      ],
      urgencies: [
        { id: "standard", label: "Стандартно", multiplier: 1, daysFactor: 1 },
        { id: "fast", label: "Ускоренно (+25%)", multiplier: 1.25, daysFactor: 0.7 },
        { id: "express", label: "Экспресс Vibe-запуск (+45%)", multiplier: 1.45, daysFactor: 0.5 },
      ],
      summaryTitle: "Предварительная оценка",
      estimatedPrice: "Ориентировочная стоимость",
      estimatedTime: "Срок реализации",
      daysUnit: "дней",
      includesNote: "Включено: адаптивный дизайн, чистый код, настройка хостинга, SSL и 30 дней гарантии.",
      btnOrderForm: "Зафиксировать цену и оставить заявку",
      btnTelegram: "Отправить расчёт в Telegram",
      briefPrefix: "Здравствуйте, Толмас! Хочу заказать сайт. Мой расчёт с сайта:",
    },
    portfolio: {
      tag: "Реальные проекты и код на GitHub",
      title: "Кейсы, которые работают на результат",
      subtitle:
        "От коммерческих сайтов для бизнеса в Ташкенте до интернет-магазинов, GPS-трекеров и AI-инструментов.",
      filters: [
        { id: "all", label: "Все проекты" },
        { id: "business", label: "Бизнес и Сайты" },
        { id: "ecommerce", label: "E-Commerce" },
        { id: "app", label: "Веб-приложения & AI" },
      ],
      viewCode: "GitHub / Детали",
      orderSimilar: "Хочу похожий",
    },
    vibe: {
      tag: "Почему клиенты выбирают Vibe Coding",
      title: "Скорость AI + надёжность Senior-инженера",
      subtitle:
        "Обычные студии берут деньги за раздутый штат и месяцы согласований. Я использую AI-пайплайны разработки и собственный инженерный контроль кода — вы получаете премиальный сайт в 3 раза быстрее.",
      tableHeaders: ["Критерий", "Веб-студия", "Обычный фрилансер", "Толмас (AI Vibe Coding)"],
      comparison: [
        {
          metric: "Сроки запуска",
          agency: "1–3 месяца",
          freelance: "2–4 недели (срывы)",
          tolmas: "3–10 дней по графику",
        },
        {
          metric: "Стоимость",
          agency: "$1,500 – $5,000+",
          freelance: "$300 – $800",
          tolmas: "от $290 (фиксированно)",
        },
        {
          metric: "Качество и скорость",
          agency: "Хорошо, но часто тяжёлый",
          freelance: "Шаблон / конструктор",
          tolmas: "Next.js, 98–100 PageSpeed",
        },
        {
          metric: "SEO под Google & Яндекс",
          agency: "Доплата от $500/мес",
          freelance: "Обычно отсутствует",
          tolmas: "Заложено в архитектуру сразу",
        },
      ],
      processTitle: "Как мы запустим ваш сайт за 5 шагов",
      steps: [
        {
          num: "01",
          title: "Бриф за 15 минут",
          desc: "Обсуждаем нишу, конкурентов в Ташкенте/СНГ и главную цель сайта — заявки, продажи или бренд.",
        },
        {
          num: "02",
          title: "Прототип за 24 часа",
          desc: "Показываю структуру, тексты и визуальную концепцию ещё до основной оплаты.",
        },
        {
          num: "03",
          title: "AI Vibe-разработка",
          desc: "Собираю быстрый, адаптивный сайт на Next.js/React с анимациями, калькулятором и чистым кодом.",
        },
        {
          num: "04",
          title: "SEO и приём заявок",
          desc: "Настраиваю Schema.org, мета-теги, Telegram-бота, Google Search Console и Яндекс.Вебмастер.",
        },
        {
          num: "05",
          title: "Запуск и 30 дней гарантии",
          desc: "Подключаю ваш домен, передаю все доступы и исходный код, обучаю управлению сайтом.",
        },
      ],
    },
    about: {
      tag: "Личный бренд и экспертиза",
      title: "Толмасбек Муртазоев — инженер, дизайнер и AI-разработчик",
      bio: "У меня два профильных технических образования — БГУИР (Минск) и ТАТУ (Ташкент), коммерческий опыт Frontend-разработки в федеральной компании «Автобус1» и более 4 лет успешной проектной работы. Я не просто «верстаю картинки» — я проектирую цифровые продукты, которые окупаются с первых заявок.",
      highlights: [
        {
          title: "БГУИР (Минск) & ТАТУ (Ташкент)",
          desc: "Высшее инженерное образование в сфере электронных систем и мобильного программирования.",
        },
        {
          title: "Опыт в «Автобус1» + 100+ клиентов",
          desc: "Разработка высоконагруженных интерфейсов, личных кабинетов и коммерческих сайтов.",
        },
        {
          title: "Awwwards & Сертификации",
          desc: "Awwwards Site of the Day (Nova Stream), AWS Solutions Architect, Meta Frontend Professional.",
        },
        {
          title: "Прямая работа без посредников",
          desc: "Вы общаетесь напрямую с разработчиком в Telegram — без менеджеров и испорченного телефона.",
        },
      ],
      testimonialsTitle: "Что говорят клиенты",
      testimonials: [
        {
          name: "Азиз Каримов",
          role: "Руководитель, «Дом Печати» (Ташкент)",
          text: "Заказали сайт для рекламного агентства. Толмас предложил современную структуру, сделал всё за неделю и подключил заявки в Telegram. Уже в первый месяц пошли клиенты из Google.",
          result: "+40% заявок за 1-й месяц",
        },
        {
          name: "Дмитрий Волков",
          role: "Основатель E-Commerce проекта",
          text: "Нужен был быстрый интернет-магазин без тормозов WordPress. Получили чистый, молниеносный сайт с удобной мобильной версией. Подход с Vibe Coding реально экономит недели.",
          result: "PageSpeed 99/100",
        },
        {
          name: "Сардор Рахимов",
          role: "Владелец сервисного бизнеса",
          text: "Очень порадовала адекватная цена в долларах и то, что не пришлось ничего объяснять дважды. Всё чётко, в срок, с готовым SEO и подключённой аналитикой.",
          result: "Запуск за 5 дней",
        },
      ],
    },
    blog: {
      tag: "Полезные гайды и SEO-экспертиза",
      title: "Как получать максимум клиентов из интернета в 2026",
      subtitle: "Практические статьи о ценах на сайты в Узбекистане, SEO-выводе в ТОП и AI-разработке.",
      readMore: "Читать статью",
      backToHome: "Вернуться на главную",
      minRead: "мин чтения",
    },
    seoBlock: {
      tag: "SEO-экспертиза • Ташкент, Узбекистан и СНГ",
      title: "Создание сайтов под ключ в Ташкенте с выводом в ТОП Google и Яндекс",
      paragraphs: [
        "Если вы ищете профессиональное создание сайтов в Ташкенте, Узбекистане или для бизнеса в странах СНГ, важно учитывать не только красивый дизайн, но и технический фундамент. Более 75% клиентов сегодня ищут услуги со смартфона через Google и Яндекс. Сайт, собранный на тяжёлом конструкторе, долго загружается, теряет позиции в поиске и сливает ваш рекламный бюджет.",
        "Я разрабатываю сайты на современном стеке Next.js, React и TypeScript с применением методологии AI & Vibe Coding. Это позволяет запускать лендинги, корпоративные сайты, интернет-магазины и веб-приложения в 3 раза быстрее классических веб-студий — при сохранении идеального кода, 98–100 баллов в Google PageSpeed Insights и встроенной SEO-оптимизации.",
        "В каждый проект изначально закладываются микроразметка Schema.org (LocalBusiness, Service, FAQPage), семантические заголовки, чистые URL, мультиязычность (русский, узбекский, английский с тегами hreflang), XML-карта сайта и мгновенная отправка заявок в Telegram. Это даёт вашему бизнесу в Ташкенте и СНГ мощное преимущество для выхода на первые строчки поисковой выдачи.",
      ],
      keywordsTitle: "Основные направления разработки:",
      keywordsList: [
        "Создание сайтов в Ташкенте",
        "Разработка лендингов под ключ",
        "Интернет-магазин с Payme и Click",
        "Корпоративный сайт Узбекистан",
        "SEO-оптимизация под Google и Яндекс",
        "Веб-приложения на Next.js и React",
        "Telegram-боты и Mini Apps",
        "Редизайн и ускорение сайтов",
      ],
      faqTitle: "Частые вопросы перед заказом сайта",
      faqs: [
        {
          q: "Сколько стоит создание сайта в Ташкенте и как проходит оплата?",
          a: "Лендинг под ключ стоит от $290, корпоративный сайт — от $590, интернет-магазин — от $890. Работаем по понятной схеме: 50% предоплата после утверждения структуры/прототипа и 50% после полной проверки готового сайта перед переносом на ваш домен. Оплата возможна в USD, UZS или RUB.",
        },
        {
          q: "Что такое AI & Vibe Coding и не пострадает ли качество кода?",
          a: "Vibe Coding в руках опытного инженера — это ускорение рутинной разработки с помощью топовых AI-инструментов (Claude, Cursor, Gemini) при строгом ручном контроле архитектуры, безопасности и SEO. Вы получаете чистый код на Next.js/TypeScript, который в 3 раза быстрее в разработке и в разы надёжнее шаблонных конструкторов.",
        },
        {
          q: "Будет ли мой сайт выходить в первых строчках Google и Яндекс?",
          a: "Я закладываю 100% технической базы для ТОП-выдачи: молниеносную скорость загрузки, правильную структуру H1–H3, мета-теги, Schema.org, sitemap.xml, robots.txt, мультиязычность RU/UZ/EN и регистрацию в Google Search Console и Яндекс.Вебмастере. Это даёт сильный старт для быстрого роста в поиске.",
        },
        {
          q: "Нужно ли мне самому покупать домен (.uz / .com) и хостинг?",
          a: "Я полностью помогу подобрать и зарегистрировать домен (.uz, .com, .ru) на ваше имя и настроить быстрый бесплатный или недорогой хостинг (Vercel, Netlify, VPS) с бесплатным SSL-сертификатом. Все права и доступы принадлежат исключительно вам.",
        },
        {
          q: "Как я буду получать заявки с сайта?",
          a: "Все заявки с форм и калькулятора приходят мгновенно в ваш Telegram (через Telegram-бота или напрямую в личные сообщения) и дублируются на электронную почту. По желанию подключим amoCRM, Bitrix24 или Google Таблицы.",
        },
      ],
    },
    contact: {
      tag: "Обсудим ваш проект",
      title: "Готовы запустить сайт, который приносит заказы?",
      subtitle:
        "Оставьте заявку — отвечу в течение 15–30 минут в рабочее время, подскажу оптимальное решение и сделаю бесплатную оценку.",
      formTitle: "Оставить заявку на разработку",
      nameLabel: "Ваше имя",
      namePlaceholder: "Например, Азиз",
      contactLabel: "Telegram (@username) или телефон / Email",
      contactPlaceholder: "@username или +998 90 123 45 67",
      projectLabel: "Какой сайт нужен?",
      messageLabel: "Расскажите коротко о задаче (ниша, сроки, пожелания)",
      messagePlaceholder: "Нужен сайт для клиники в Ташкенте на русском и узбекском с записью в Telegram...",
      submitBtn: "Отправить заявку",
      submittingBtn: "Отправляем...",
      successTitle: "Заявка успешно принята!",
      successDesc:
        "Спасибо! Я уже получил ваш запрос и скоро свяжусь с вами. Для самого быстрого ответа можете сразу открыть чат в Telegram — ваш бриф уже подставлен.",
      openTelegramNow: "Открыть бриф в Telegram",
      errorMsg: "Не удалось отправить форму. Пожалуйста, напишите напрямую в Telegram @tolmas_prvt.",
      directTitle: "Прямые контакты",
      directDesc: "Отвечаю лично, без менеджеров и ботов-автоответчиков.",
      responseTime: "Среднее время ответа: ~15 минут",
    },
    footer: {
      tagline: "Создаю быстрые, SEO-оптимизированные сайты и веб-приложения для бизнеса в Ташкенте, Узбекистане и СНГ.",
      navTitle: "Навигация",
      servicesTitle: "Услуги",
      contactsTitle: "Контакты",
      rights: "Все права защищены.",
      geoNote: "Ташкент, Узбекистан • Минск, Беларусь • Удалённо по всему миру",
    },
  },

  uz: {
    meta: {
      title: "Toshkentda sayt yaratish — kalit taslim | Tolmasbek Murtazoyev (AI & Vibe Coding)",
      description:
        "Toshkent, O‘zbekiston va MDH bo‘ylab professional sayt yaratish xizmati. Landing page $290 dan, korporativ saytlar, internet-do‘konlar va veb-ilovalar agentliklardan 3 baravar tezroq. Google va Yandex TOP-1 uchun kuchli SEO.",
      keywords: [
        "Toshkentda sayt yaratish",
        "sayt tayyorlash xizmati O'zbekiston",
        "landing page yaratish narxi",
        "internet do'kon yaratish Toshkent",
        "web dasturchi Toshkent",
        "SEO optimallashtirish O'zbekiston",
        "Next.js dasturchi",
        "Tolmasbek Murtazoyev",
      ],
    },
    nav: {
      services: "Xizmatlar va narxlar",
      calculator: "Kalkulyator",
      portfolio: "Keyslar",
      process: "Vibe Coding",
      about: "Men haqimda",
      blog: "SEO-Blog",
      faq: "Savol-javob",
      cta: "Sayt buyurtma qilish",
    },
    hero: {
      badge: "Yangi loyihalar uchun ochiqman • Toshkent & MDH",
      h1Start: "Mijoz olib keladigan ",
      h1Accent: "zamonaviy saytlar",
      h1End: " — agentliklardan 3× tezroq",
      subtitle:
        "Full-Stack muhandislik tajribasini (Next.js, React, Node.js) AI & Vibe Coding texnologiyalari bilan birlashtiraman. Biznesingiz uchun $290 dan boshlab 3–10 kunda tezkor va SEO-tayyor saytlar yarataman.",
      ctaPrimary: "Narxni hisoblash",
      ctaSecondary: "Telegramda yozish",
      trustNote: "24 soat ichida bepul birinchi ekran prototipi va loyiha auditi",
      stats: [
        { value: "4+ yil", label: "Tijoriy tajriba" },
        { value: "100+", label: "Mamnun mijozlar" },
        { value: "98–100", label: "Google PageSpeed" },
        { value: "3 kundan", label: "Tayyor topshirish" },
      ],
      terminalTitle: "tolmas-vibe-engine.ts — Production Ready",
      terminalLines: [
        { cmd: "npx create-client-growth --market=UZ,CIS", out: "✓ Next.js + SSR + SEO arxitekturasi tayyor" },
        { cmd: "vibe-build --design=premium --speed=3x", out: "✓ Mobil moslashuvchan UI/UX + kalkulyator" },
        { cmd: "seo-boost --schema=LocalBusiness,FAQ --hreflang=ru,uz,en", out: "✓ Google & Yandex indeksatsiya: 100/100" },
        { cmd: "deploy --leads=telegram-bot,email", out: "🚀 Sayt ishga tushdi va buyurtmalar qabul qilmoqda!" },
      ],
    },
    services: {
      tag: "Shaffof narxlar (USD)",
      title: "Har qanday biznes miqyosi uchun yechimlar",
      subtitle:
        "Ish boshlashdan oldin aniq belgilangan narx, toza kod va reklama hamda SEO-targ‘ibotga 100% tayyor sayt.",
      popularBadge: "Eng mashhur",
      fromLabel: "dan",
      orderBtn: "Tarifni tanlash",
      items: [
        {
          id: "landing",
          name: "Landing Page / Start",
          price: 290,
          timeline: "3–5 kun",
          description: "Google, Yandex va Instagram reklamalari uchun yuqori konversiyali bir sahifali sayt.",
          features: [
            "Yuqori konversiyali unikal dizayn",
            "Smartfon va planshetlarga to‘liq moslashuv",
            "Arizalar darhol Telegram-bot va Emailga keladi",
            "Bazaviy SEO va PageSpeed 95+",
            ".uz / .com domen va SSL ulash",
          ],
        },
        {
          id: "corporate",
          name: "Korporativ sayt",
          price: 590,
          timeline: "7–10 kun",
          popular: true,
          description: "Qidiruv tizimlaridan doimiy organik mijozlar olish uchun ko‘p sahifali kompaniya sayti.",
          features: [
            "8–10 tagacha sahifa (Xizmatlar, Keyslar, Blog, Aloqa)",
            "Ko‘p tillilik RU / UZ / EN (hreflang bilan)",
            "Chuqur SEO: Schema.org, Sitemap, meta-teglar",
            "Interaktiv narx kalkulyatori yoki kviz",
            "CRM, Telegram-xabarnomalar va analitika",
          ],
        },
        {
          id: "ecommerce",
          name: "Internet-do‘kon",
          price: 890,
          timeline: "10–14 kun",
          description: "Katalog, filtrlar, savatcha va onlayn to‘lov tizimlariga ega tezkor E-Commerce.",
          features: [
            "Qulay katalog, filtrlar, qidiruv va savatcha",
            "To‘lov tizimlari (Payme, Click, Uzum, Stripe)",
            "Mahsulot va buyurtmalar uchun admin-panel",
            "Buyurtmalar haqida Telegramga xabarnoma",
            "Mahsulot va kategoriyalar uchun SEO-tuzilma",
          ],
        },
        {
          id: "webapp",
          name: "Veb-ilova / MVP",
          price: 1200,
          timeline: "14 kundan",
          description: "Shaxsiy kabinetlar, CRM, SaaS-xizmatlar va AI-tizimlar (backend va ma’lumotlar bazasi bilan).",
          features: [
            "Next.js, React, Node.js, PostgreSQL arxitekturasi",
            "Avtorizatsiya, rollar va shaxsiy kabinet",
            "AI / LLM API integratsiyasi (OpenAI, Gemini, Claude)",
            "REST API, WebSockets, Telegram Mini Apps",
            "Testlash, hujjatlar va texnik qo‘llab-quvvatlash",
          ],
        },
      ],
    },
    calculator: {
      tag: "Interaktiv hisob-kitob",
      title: "Saytingiz narxi va muddatini 30 soniyada biling",
      subtitle:
        "Kerakli funksiyalarni tanlang va tayyor brifni to‘g‘ridan-to‘g‘ri Telegramga yoki forma orqali yuboring.",
      step1: "1. Loyiha turi",
      step2: "2. Qo‘shimcha modullar",
      step3: "3. Ishga tushirish tezligi",
      types: [
        { id: "landing", label: "Landing Page (Sotuvchi)", basePrice: 290, baseDays: 4 },
        { id: "corporate", label: "Korporativ sayt", basePrice: 590, baseDays: 8 },
        { id: "ecommerce", label: "Internet-do‘kon", basePrice: 890, baseDays: 12 },
        { id: "webapp", label: "Veb-ilova / SaaS", basePrice: 1200, baseDays: 16 },
        { id: "redesign", label: "Redizayn / Tezlashtirish", basePrice: 250, baseDays: 4 },
      ],
      addons: [
        { id: "seo_pro", label: "Kuchaytirilgan SEO (Google & Yandex TOP)", price: 140, days: 2 },
        { id: "multilang", label: "Ko‘p tillilik (RU / UZ / EN)", price: 120, days: 2 },
        { id: "tg_bot", label: "Arizalar uchun Telegram-bot", price: 80, days: 1 },
        { id: "payments", label: "Onlayn to‘lov (Payme / Click / Stripe)", price: 160, days: 2 },
        { id: "cms", label: "Kontent uchun Admin-panel (CMS)", price: 150, days: 2 },
        { id: "ai_chat", label: "Sayt uchun AI-konsultant (GPT/Gemini)", price: 180, days: 2 },
      ],
      urgencies: [
        { id: "standard", label: "Standart", multiplier: 1, daysFactor: 1 },
        { id: "fast", label: "Tezlashtirilgan (+25%)", multiplier: 1.25, daysFactor: 0.7 },
        { id: "express", label: "Ekspress Vibe-start (+45%)", multiplier: 1.45, daysFactor: 0.5 },
      ],
      summaryTitle: "Dastlabki hisob-kitob",
      estimatedPrice: "Taxminiy narx",
      estimatedTime: "Bajarish muddati",
      daysUnit: "kun",
      includesNote: "Ichiga kiradi: mobil dizayn, toza kod, hosting sozlash, SSL va 30 kun kafolat.",
      btnOrderForm: "Narxni band qilish va ariza qoldirish",
      btnTelegram: "Hisobni Telegramga yuborish",
      briefPrefix: "Assalomu alaykum, Tolmas! Sayt buyurtma qilmoqchiman. Mening hisobim:",
    },
    portfolio: {
      tag: "Real loyihalar va GitHub kodi",
      title: "Natija beradigan real keyslar",
      subtitle:
        "Toshkentdagi bizneslar uchun tijoriy saytlardan tortib internet-do‘konlar, GPS-trekerlar va AI-vositalargacha.",
      filters: [
        { id: "all", label: "Barcha loyihalar" },
        { id: "business", label: "Biznes va Saytlar" },
        { id: "ecommerce", label: "E-Commerce" },
        { id: "app", label: "Veb-ilovalar & AI" },
      ],
      viewCode: "GitHub / Batafsil",
      orderSimilar: "Shunga o‘xshash kerak",
    },
    vibe: {
      tag: "Nega mijozlar Vibe Codingni tanlaydi",
      title: "AI tezligi + Senior muhandis ishonchliligi",
      subtitle:
        "Oddiy studiyalar oylab vaqt va katta byudjet talab qiladi. Men zamonaviy AI-dasturlash va muhandislik nazoratini birlashtiraman — siz 3 baravar tezroq va sifatli natija olasiz.",
      tableHeaders: ["Mezon", "Veb-studiya", "Oddiy frilanser", "Tolmas (AI Vibe Coding)"],
      comparison: [
        {
          metric: "Muddat",
          agency: "1–3 oy",
          freelance: "2–4 hafta",
          tolmas: "3–10 kun aniq jadvalda",
        },
        {
          metric: "Narx",
          agency: "$1,500 – $5,000+",
          freelance: "$300 – $800",
          tolmas: "$290 dan (qat’iy narx)",
        },
        {
          metric: "Sifat va tezlik",
          agency: "Yaxshi, lekin og‘ir",
          freelance: "Tayyor shablon",
          tolmas: "Next.js, 98–100 PageSpeed",
        },
        {
          metric: "Google & Yandex SEO",
          agency: "Qo‘shimcha $500/oy",
          freelance: "Odatda yo‘q",
          tolmas: "Arxitekturaga oldindan kiritilgan",
        },
      ],
      processTitle: "Saytingizni 5 qadamda ishga tushiramiz",
      steps: [
        {
          num: "01",
          title: "15 daqiqalik brif",
          desc: "Biznesingiz, Toshkent/MDHdagi raqobatchilar va asosiy maqsadingizni tahlil qilamiz.",
        },
        {
          num: "02",
          title: "24 soatda prototip",
          desc: "Asosiy to‘lovdan oldin tuzilma va vizual konseptni ko‘rsataman.",
        },
        {
          num: "03",
          title: "AI Vibe-dasturlash",
          desc: "Next.js/React asosida tezkor, chiroyli va mobil moslashuvchan sayt yig‘aman.",
        },
        {
          num: "04",
          title: "SEO va arizalar",
          desc: "Schema.org, meta-teglar, Telegram-bot, Google Search Console va Yandex Webmasterni ulayman.",
        },
        {
          num: "05",
          title: "Ishga tushirish va kafolat",
          desc: "Domeningizni ulayman, barcha kod va kirishlarni topshiraman hamda 30 kun kafolat beraman.",
        },
      ],
    },
    about: {
      tag: "Shaxsiy brend va ekspertiza",
      title: "Tolmasbek Murtazoyev — muhandis, dizayner va AI-dasturchi",
      bio: "Ikki oliy texnik ma’lumotga egaman — BSUIR (Minsk) va TATU (Toshkent), «Avtobus1» kompaniyasida tijoriy Frontend tajribasi va 4+ yillik muvaffaqiyatli loyihalar. Men shunchaki chiroyli sahifa emas, balki birinchi oydanoq foyda keltiradigan raqamli vosita yarataman.",
      highlights: [
        {
          title: "BSUIR (Minsk) & TATU (Toshkent)",
          desc: "Elektron tizimlar va mobil dasturlash bo‘yicha oliy muhandislik ta’limi.",
        },
        {
          title: "«Avtobus1» tajribasi + 100+ mijoz",
          desc: "Yuqori yuklamali interfeyslar, shaxsiy kabinetlar va biznes saytlar.",
        },
        {
          title: "Awwwards & Sertifikatlar",
          desc: "Awwwards Site of the Day (Nova Stream), AWS Solutions Architect, Meta Frontend.",
        },
        {
          title: "Vositachilarsiz to‘g‘ridan-to‘g‘ri",
          desc: "Telegramda bevosita dasturchi bilan muloqot — tez, aniq va ortiqcha ustamasiz.",
        },
      ],
      testimonialsTitle: "Mijozlar fikrlari",
      testimonials: [
        {
          name: "Aziz Karimov",
          role: "Rahbar, «Dom Pechati» (Toshkent)",
          text: "Reklama agentligimiz uchun sayt buyurtma qildik. Tolmas zamonaviy tuzilma taklif qildi, bir haftada tayyorlab Telegramga ulab berdi. Birinchi oydanoq Googledan mijozlar kela boshladi.",
          result: "1-oyda +40% ariza",
        },
        {
          name: "Dmitriy Volkov",
          role: "E-Commerce loyiha asoschisi",
          text: "WordPress kabi sekin ishlamaydigan tezkor internet-do‘kon kerak edi. Mobil versiyasi juda qulay va chaqmoqdek tez sayt oldik. Vibe Coding yondashuvi haftalarni tejaydi.",
          result: "PageSpeed 99/100",
        },
        {
          name: "Sardor Rahimov",
          role: "Servis biznesi egasi",
          text: "Narxlarning shaffofligi va hamma narsani birinchi safardan tushunishi juda yoqdi. Hammasi o‘z vaqtida, tayyor SEO va analitika bilan topshirildi.",
          result: "5 kunda ishga tushdi",
        },
      ],
    },
    blog: {
      tag: "Foydali qo‘llanmalar va SEO",
      title: "2026-yilda internetdan maksimal mijoz olish sirlari",
      subtitle: "O‘zbekistonda sayt narxlari, Google TOP-1ga chiqish va AI-dasturlash bo‘yicha amaliy maqolalar.",
      readMore: "Maqolani o‘qish",
      backToHome: "Bosh sahifaga qaytish",
      minRead: "daq o‘qish",
    },
    seoBlock: {
      tag: "SEO-ekspertiza • Toshkent, O‘zbekiston va MDH",
      title: "Toshkentda kalit taslim sayt yaratish va Google/Yandex TOP-1ga chiqarish",
      paragraphs: [
        "Agar siz Toshkentda yoki butun O‘zbekiston bo‘ylab biznesingiz uchun professional sayt yaratish xizmatini izlayotgan bo‘lsangiz, faqat dizayn emas, balki texnik poydevor ham hal qiluvchi ahamiyatga ega. Bugungi kunda mijozlarning 75% dan ortig‘i xizmatlarni smartfon orqali Google va Yandexdan qidiradi.",
        "Men zamonaviy Next.js, React va TypeScript texnologiyalari hamda AI & Vibe Coding metodologiyasi asosida saytlar ishlab chiqaman. Bu sizga landing page, korporativ sayt yoki internet-do‘konni oddiy studiyalarga qaraganda 3 baravar tezroq, 98–100 PageSpeed tezligi va kuchli SEO bilan ishga tushirish imkonini beradi.",
        "Har bir loyihaga Schema.org mikrobelgilash, ko‘p tilli hreflang (O‘zbek, Rus, Ingliz), sitemap.xml, toza URL manzillar va Telegram-bot orqali arizalarni qabul qilish oldindan kiritiladi.",
      ],
      keywordsTitle: "Asosiy yo‘nalishlar:",
      keywordsList: [
        "Toshkentda sayt yaratish",
        "Landing page buyurtma qilish",
        "Payme va Click bilan internet-do‘kon",
        "Korporativ sayt O‘zbekiston",
        "Google va Yandex SEO",
        "Next.js va React veb-ilovalar",
        "Telegram-botlar va Mini Apps",
        "Saytlarni tezlashtirish va redizayn",
      ],
      faqTitle: "Ko‘p beriladigan savollar",
      faqs: [
        {
          q: "Toshkentda sayt yaratish qancha turadi va to‘lov qanday amalga oshiriladi?",
          a: "Landing page $290 dan, korporativ sayt $590 dan, internet-do‘kon $890 dan boshlanadi. To‘lov 50/50 sxemasida: prototip tasdiqlangach 50% va tayyor saytni tekshirganingizdan so‘ng qolgan 50% to‘lanadi.",
        },
        {
          q: "AI & Vibe Coding kod sifatiga salbiy ta’sir qilmaydimi?",
          a: "Yo‘q, aksincha — tajribali muhandis nazorati ostida AI vositalari rutinani tezlashtiradi, arxitektura, xavfsizlik va SEO esa qo‘lda tekshiriladi. Natijada konstruktorlardan ancha tez va ishonchli Next.js sayt olasiz.",
        },
        {
          q: "Saytim Google va Yandex qidiruvida birinchi o‘rinlarga chiqadimi?",
          a: "Men TOP-1 uchun zarur bo‘lgan 100% texnik SEO bazasini yarataman: yuqori tezlik, semantik sarlavhalar, Schema.org, sitemap, RU/UZ/EN tillar va Google Search Console / Yandex Webmasterga ulash.",
        },
        {
          q: "Domen (.uz / .com) va hostingni o‘zim sotib olishim kerakmi?",
          a: "Men .uz yoki .com domenni sizning nomingizga ro‘yxatdan o‘tkazishda va tezkor SSL-sertifikatli hostingni sozlashda to‘liq yordam beraman. Barcha huquqlar sizda qoladi.",
        },
        {
          q: "Saytdan kelgan buyurtmalarni qayerda ko‘raman?",
          a: "Barcha arizalar darhol Telegramingizga (bot orqali) va elektron pochtangizga keladi. Istasangiz amoCRM yoki Google Sheets bilan ham bog‘lab beraman.",
        },
      ],
    },
    contact: {
      tag: "Loyihangizni muhokama qilamiz",
      title: "Buyurtma olib keladigan sayt ishga tushirishga tayyormisiz?",
      subtitle: "Ariza qoldiring — 15–30 daqiqa ichida javob beraman va bepul hisob-kitob qilib beraman.",
      formTitle: "Sayt yaratishga ariza qoldirish",
      nameLabel: "Ismingiz",
      namePlaceholder: "Masalan, Aziz",
      contactLabel: "Telegram (@username) yoki telefon / Email",
      contactPlaceholder: "@username yoki +998 90 123 45 67",
      projectLabel: "Qanday sayt kerak?",
      messageLabel: "Vazifa haqida qisqacha yozing",
      messagePlaceholder: "Toshkentdagi klinika uchun o‘zbek va rus tillarida sayt kerak...",
      submitBtn: "Arizani yuborish",
      submittingBtn: "Yuborilmoqda...",
      successTitle: "Arizangiz muvaffaqiyatli qabul qilindi!",
      successDesc:
        "Rahmat! So‘rovingizni oldim va tez orada bog‘lanaman. Eng tezkor javob uchun Telegram chatini ochishingiz mumkin.",
      openTelegramNow: "Telegramda brifni ochish",
      errorMsg: "Yuborishda xatolik yuz berdi. Iltimos, to‘g‘ridan-to‘g‘ri @tolmas_prvt ga yozing.",
      directTitle: "To‘g‘ridan-to‘g‘ri aloqa",
      directDesc: "Menejerlarsiz, shaxsan o‘zim javob beraman.",
      responseTime: "O‘rtacha javob vaqti: ~15 daqiqa",
    },
    footer: {
      tagline: "Toshkent, O‘zbekiston va MDH bizneslari uchun tezkor, SEO-tayyor saytlar va veb-ilovalar yarataman.",
      navTitle: "Navigatsiya",
      servicesTitle: "Xizmatlar",
      contactsTitle: "Aloqa",
      rights: "Barcha huquqlar himoyalangan.",
      geoNote: "Toshkent, O‘zbekiston • Minsk, Belarus • Butun dunyo bo‘ylab",
    },
  },

  en: {
    meta: {
      title: "Custom Website Development in Tashkent & CIS | Tolmasbek Murtazoev — AI & Vibe Coding",
      description:
        "High-converting websites, e-commerce stores, and Next.js web apps built 3x faster than agencies via AI & Vibe Coding. Starting at $290. 98+ PageSpeed & built-in technical SEO for Google & Yandex Top-1.",
      keywords: [
        "web developer Tashkent Uzbekistan",
        "website development CIS",
        "Next.js freelance developer",
        "AI vibe coding web development",
        "custom landing page design",
        "e-commerce development Uzbekistan",
        "SEO website development",
        "Tolmasbek Murtazoev",
      ],
    },
    nav: {
      services: "Services & Pricing",
      calculator: "Calculator",
      portfolio: "Cases",
      process: "Vibe Coding",
      about: "About",
      blog: "SEO Blog",
      faq: "FAQ",
      cta: "Order a Website",
    },
    hero: {
      badge: "Available for new projects • Tashkent, CIS & Worldwide",
      h1Start: "I build websites that ",
      h1Accent: "win clients",
      h1End: " — 3× faster than agencies",
      subtitle:
        "Combining Full-Stack engineering experience (Next.js, React, Node.js) with AI & Vibe Coding workflows. Launching blazing-fast, SEO-engineered websites from $290 in 3–10 days.",
      ctaPrimary: "Calculate Cost",
      ctaSecondary: "Message on Telegram",
      trustNote: "Free hero-section prototype & project audit within 24 hours",
      stats: [
        { value: "4+ yrs", label: "Commercial Experience" },
        { value: "100+", label: "Happy Clients" },
        { value: "98–100", label: "Google PageSpeed" },
        { value: "3+ days", label: "Turnkey Delivery" },
      ],
      terminalTitle: "tolmas-vibe-engine.ts — Production Ready",
      terminalLines: [
        { cmd: "npx create-client-growth --market=UZ,CIS,Global", out: "✓ Next.js + SSR + Technical SEO ready" },
        { cmd: "vibe-build --design=premium --speed=3x", out: "✓ Responsive UI/UX + interactive calculator" },
        { cmd: "seo-boost --schema=LocalBusiness,FAQ --hreflang=ru,uz,en", out: "✓ Google & Yandex readiness: 100/100" },
        { cmd: "deploy --leads=telegram-bot,email", out: "🚀 Live in production and capturing leads!" },
      ],
    },
    services: {
      tag: "Transparent USD Pricing",
      title: "Solutions tailored to your business stage",
      subtitle:
        "Fixed price before we start, clean TypeScript code without bloated templates, and full readiness for paid ads and organic SEO.",
      popularBadge: "Most Popular",
      fromLabel: "from",
      orderBtn: "Choose Plan",
      items: [
        {
          id: "landing",
          name: "Landing Page / Launch",
          price: 290,
          timeline: "3–5 days",
          description: "High-converting single-page site designed to turn Google, Yandex & Instagram traffic into leads.",
          features: [
            "Custom conversion-focused UI/UX design",
            "Mobile-first responsive layout",
            "Instant lead alerts to Telegram Bot + Email",
            "Core technical SEO & 95+ PageSpeed",
            "Domain (.uz / .com) & SSL setup included",
          ],
        },
        {
          id: "corporate",
          name: "Corporate Website",
          price: 590,
          timeline: "7–10 days",
          popular: true,
          description: "Multi-page business platform engineered to capture organic search traffic consistently.",
          features: [
            "Up to 8–10 pages (Services, Cases, Blog, Contact)",
            "Multilingual RU / UZ / EN with hreflang tags",
            "Deep SEO: Schema.org, Sitemap, metadata",
            "Interactive cost calculator or lead quiz",
            "CRM, Telegram notifications & analytics setup",
          ],
        },
        {
          id: "ecommerce",
          name: "E-Commerce Store",
          price: 890,
          timeline: "10–14 days",
          description: "Fast online store with catalog, filters, cart, and seamless local & global payments.",
          features: [
            "Product catalog, filters, search & cart",
            "Payment integration (Payme, Click, Stripe)",
            "Admin dashboard for products & orders",
            "Real-time Telegram order notifications",
            "SEO-optimized product & category pages",
          ],
        },
        {
          id: "webapp",
          name: "Web App / SaaS MVP",
          price: 1200,
          timeline: "14+ days",
          description: "Client portals, CRM tools, SaaS MVPs, and AI-powered products with backend & database.",
          features: [
            "Next.js, React, Node.js & PostgreSQL stack",
            "Authentication, user roles & dashboards",
            "AI / LLM API integration (OpenAI, Gemini, Claude)",
            "REST API, WebSockets, Telegram Mini Apps",
            "Testing, documentation & ongoing support",
          ],
        },
      ],
    },
    calculator: {
      tag: "Interactive Estimate",
      title: "Calculate your website cost & timeline in 30 seconds",
      subtitle:
        "Pick your project scope and send the structured brief directly to my Telegram or via the contact form.",
      step1: "1. Project Type",
      step2: "2. Optional Modules",
      step3: "3. Delivery Speed",
      types: [
        { id: "landing", label: "Landing Page", basePrice: 290, baseDays: 4 },
        { id: "corporate", label: "Corporate Website", basePrice: 590, baseDays: 8 },
        { id: "ecommerce", label: "E-Commerce Store", basePrice: 890, baseDays: 12 },
        { id: "webapp", label: "Web App / SaaS", basePrice: 1200, baseDays: 16 },
        { id: "redesign", label: "Redesign / Speedup", basePrice: 250, baseDays: 4 },
      ],
      addons: [
        { id: "seo_pro", label: "Advanced SEO (Google & Yandex Top)", price: 140, days: 2 },
        { id: "multilang", label: "Multilingual (RU / UZ / EN)", price: 120, days: 2 },
        { id: "tg_bot", label: "Telegram Lead Bot", price: 80, days: 1 },
        { id: "payments", label: "Online Payments (Payme / Click / Stripe)", price: 160, days: 2 },
        { id: "cms", label: "Content Admin Panel (CMS)", price: 150, days: 2 },
        { id: "ai_chat", label: "AI Assistant Widget (GPT/Gemini)", price: 180, days: 2 },
      ],
      urgencies: [
        { id: "standard", label: "Standard", multiplier: 1, daysFactor: 1 },
        { id: "fast", label: "Accelerated (+25%)", multiplier: 1.25, daysFactor: 0.7 },
        { id: "express", label: "Express Vibe Launch (+45%)", multiplier: 1.45, daysFactor: 0.5 },
      ],
      summaryTitle: "Estimated Scope",
      estimatedPrice: "Estimated Investment",
      estimatedTime: "Estimated Delivery",
      daysUnit: "days",
      includesNote: "Includes: responsive UI/UX, clean code, hosting setup, SSL, and 30-day warranty.",
      btnOrderForm: "Lock in Estimate & Send Request",
      btnTelegram: "Send Brief to Telegram",
      briefPrefix: "Hi Tolmas! I'd like to order a website. Here is my estimate:",
    },
    portfolio: {
      tag: "Real Projects & Open Source on GitHub",
      title: "Case studies built for real results",
      subtitle:
        "From Tashkent business websites to full e-commerce platforms, GPS trackers, and multi-AI browser extensions.",
      filters: [
        { id: "all", label: "All Projects" },
        { id: "business", label: "Business & Sites" },
        { id: "ecommerce", label: "E-Commerce" },
        { id: "app", label: "Web Apps & AI" },
      ],
      viewCode: "GitHub / Details",
      orderSimilar: "Order Similar",
    },
    vibe: {
      tag: "The Vibe Coding Advantage",
      title: "AI velocity + Senior engineering discipline",
      subtitle:
        "Traditional agencies charge for overhead and slow meetings. I pair AI-accelerated workflows with hands-on software architecture so you launch 3x faster without sacrificing code quality.",
      tableHeaders: ["Criteria", "Traditional Agency", "Average Freelancer", "Tolmas (AI Vibe Coding)"],
      comparison: [
        {
          metric: "Timeline",
          agency: "1–3 months",
          freelance: "2–4 weeks",
          tolmas: "3–10 days on schedule",
        },
        {
          metric: "Budget",
          agency: "$1,500 – $5,000+",
          freelance: "$300 – $800",
          tolmas: "From $290 (fixed price)",
        },
        {
          metric: "Performance",
          agency: "Good, often bloated",
          freelance: "Generic template",
          tolmas: "Next.js, 98–100 PageSpeed",
        },
        {
          metric: "Technical SEO",
          agency: "Extra $500+/mo",
          freelance: "Usually missing",
          tolmas: "Built into architecture",
        },
      ],
      processTitle: "5 steps from idea to live leads",
      steps: [
        {
          num: "01",
          title: "15-Min Discovery",
          desc: "We align on your market, competitors, and primary conversion goal.",
        },
        {
          num: "02",
          title: "24-Hour Prototype",
          desc: "You review the structure and visual direction before committing to full build.",
        },
        {
          num: "03",
          title: "AI Vibe Development",
          desc: "Rapid Next.js/React build with animations, calculator, and clean TypeScript.",
        },
        {
          num: "04",
          title: "SEO & Lead Automation",
          desc: "Schema.org, metadata, Telegram lead bot, Google Search Console & Yandex setup.",
        },
        {
          num: "05",
          title: "Launch & 30-Day Support",
          desc: "Domain connection, full source code ownership, and 30 days of free support.",
        },
      ],
    },
    about: {
      tag: "Personal Brand & Engineering Background",
      title: "Tolmasbek Murtazoev — Engineer, Designer & AI Developer",
      bio: "With engineering degrees from BSUIR (Minsk) and TUIT (Tashkent), commercial Frontend experience at Avtobus1, and 4+ years of freelance delivery, I build websites engineered to pay for themselves through real leads.",
      highlights: [
        {
          title: "BSUIR (Minsk) & TUIT (Tashkent)",
          desc: "Higher engineering education in electronic systems and mobile programming.",
        },
        {
          title: "Avtobus1 Experience + 100+ Clients",
          desc: "Commercial frontend architecture, client portals, and conversion websites.",
        },
        {
          title: "Awwwards & Certifications",
          desc: "Awwwards Site of the Day (Nova Stream), AWS Solutions Architect, Meta Frontend.",
        },
        {
          title: "Direct Communication",
          desc: "Work directly with the engineer on Telegram — zero middlemen or agency markups.",
        },
      ],
      testimonialsTitle: "Client Feedback",
      testimonials: [
        {
          name: "Aziz Karimov",
          role: "Director, Dom Pechati (Tashkent)",
          text: "We ordered a corporate website for our advertising agency. Tolmas delivered a modern site in a week with instant Telegram leads. Organic Google inquiries started in month one.",
          result: "+40% leads in month 1",
        },
        {
          name: "Dmitry Volkov",
          role: "E-Commerce Founder",
          text: "We needed a fast store without WordPress bloat. We got a lightning-fast, mobile-friendly storefront. His Vibe Coding workflow truly saves weeks.",
          result: "99/100 PageSpeed",
        },
        {
          name: "Sardor Rahimov",
          role: "Service Business Owner",
          text: "Transparent USD pricing and zero misunderstandings. Delivered on time with full SEO setup and analytics ready out of the box.",
          result: "Launched in 5 days",
        },
      ],
    },
    blog: {
      tag: "Actionable Guides & SEO Insights",
      title: "How to win more clients online in 2026",
      subtitle: "Practical guides on website pricing in Uzbekistan, ranking #1 on Google & Yandex, and AI development.",
      readMore: "Read Article",
      backToHome: "Back to Home",
      minRead: "min read",
    },
    seoBlock: {
      tag: "SEO Engineering • Tashkent, Uzbekistan & CIS",
      title: "Turnkey Website Development Built to Rank #1 on Google & Yandex",
      paragraphs: [
        "When ordering website development in Tashkent, Uzbekistan, or across the CIS region, design alone is not enough. Over 75% of buyers search from mobile devices on Google and Yandex. Slow template sites lose rankings and waste ad spend.",
        "I engineer websites with Next.js, React, and TypeScript powered by AI & Vibe Coding. This delivers landing pages, corporate websites, e-commerce stores, and SaaS MVPs 3x faster than agencies while achieving 98–100 Google PageSpeed scores.",
        "Every build includes Schema.org structured data (LocalBusiness, Service, FAQPage), multilingual hreflang support (RU / UZ / EN), clean semantic HTML, XML sitemaps, and instant Telegram lead routing.",
      ],
      keywordsTitle: "Core Services & Specialties:",
      keywordsList: [
        "Website Development in Tashkent",
        "High-Converting Landing Pages",
        "E-Commerce with Payme, Click & Stripe",
        "Corporate Websites Uzbekistan & CIS",
        "Google & Yandex Technical SEO",
        "Next.js & React Web Applications",
        "Telegram Bots & Mini Apps",
        "Website Redesign & Speed Optimization",
      ],
      faqTitle: "Frequently Asked Questions",
      faqs: [
        {
          q: "How much does a website cost and how do payments work?",
          a: "Landing pages start at $290, corporate sites at $590, and e-commerce stores at $890. Standard terms are 50% upfront after prototype approval and 50% upon final review before launch.",
        },
        {
          q: "Does AI & Vibe Coding compromise code quality?",
          a: "Not at all — under senior engineering supervision, AI accelerates repetitive work while architecture, security, and SEO are carefully verified. You get clean Next.js/TypeScript code that outperforms website builders.",
        },
        {
          q: "Will my website rank on Google and Yandex?",
          a: "Every project ships with 100% technical SEO foundations: fast Core Web Vitals, semantic headings, Schema.org JSON-LD, sitemap.xml, hreflang, and Search Console / Webmaster setup.",
        },
        {
          q: "Do I need to buy hosting and a domain myself?",
          a: "I help you register your domain (.uz, .com, etc.) in your own name and deploy to fast, reliable hosting (Vercel, Netlify, or VPS) with free SSL. You keep 100% ownership.",
        },
        {
          q: "How will I receive leads from the website?",
          a: "Leads from forms and the calculator arrive instantly in your Telegram via Bot API and copy to your email. Optional integrations with amoCRM, Bitrix24, or Google Sheets are available.",
        },
      ],
    },
    contact: {
      tag: "Let's Discuss Your Project",
      title: "Ready to launch a website that brings real orders?",
      subtitle: "Send a request — I typically reply within 15–30 minutes with a clear plan and free estimate.",
      formTitle: "Request a Website Quote",
      nameLabel: "Your Name",
      namePlaceholder: "e.g., Alex",
      contactLabel: "Telegram (@username), Phone, or Email",
      contactPlaceholder: "@username or +998 90 123 45 67",
      projectLabel: "Project Type",
      messageLabel: "Briefly describe your goals (niche, timeline, features)",
      messagePlaceholder: "Need a multilingual corporate site for a business in Tashkent with Telegram leads...",
      submitBtn: "Send Request",
      submittingBtn: "Sending...",
      successTitle: "Request Received!",
      successDesc:
        "Thank you! I have received your inquiry and will reply shortly. For the fastest response, you can open Telegram now with your brief pre-filled.",
      openTelegramNow: "Open Brief in Telegram",
      errorMsg: "Something went wrong. Please message me directly on Telegram @tolmas_prvt.",
      directTitle: "Direct Contacts",
      directDesc: "Talk directly with the developer — no sales reps.",
      responseTime: "Average response time: ~15 minutes",
    },
    footer: {
      tagline: "Engineering fast, SEO-optimized websites and web apps for businesses in Tashkent, Uzbekistan & CIS.",
      navTitle: "Navigation",
      servicesTitle: "Services",
      contactsTitle: "Contacts",
      rights: "All rights reserved.",
      geoNote: "Tashkent, Uzbekistan • Minsk, Belarus • Remote Worldwide",
    },
  },
};
