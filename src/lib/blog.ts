import { Locale } from "./i18n";

export interface BlogArticle {
  slug: string;
  date: string;
  readMinutes: number;
  category: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  sections: {
    heading: Record<Locale, string>;
    body: Record<Locale, string>;
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "skolko-stoit-sozdanie-sayta-v-tashkente-2026",
    date: "2026-11-20",
    readMinutes: 5,
    category: {
      ru: "Цены и рынок",
      uz: "Narxlar va bozor",
      en: "Pricing & Market",
    },
    title: {
      ru: "Сколько стоит создание сайта в Ташкенте и Узбекистане в 2026 году: честный разбор",
      uz: "2026-yilda Toshkentda sayt yaratish qancha turadi: ochiq tahlil",
      en: "How Much Does a Website Cost in Tashkent & Uzbekistan in 2026?",
    },
    excerpt: {
      ru: "Сравниваем цены веб-студий, конструкторов и AI Vibe-разработки: за что стоит платить, а где бизнес переплачивает в 3 раза.",
      uz: "Veb-studiyalar, konstruktorlar va AI Vibe-dasturlash narxlarini solishtiramiz: nimaga pul to‘lash kerak va qayerda ortiqcha xarajat qilinadi.",
      en: "Comparing web agencies, templates, and AI Vibe Coding: what actually drives ROI and where businesses overpay.",
    },
    sections: [
      {
        heading: {
          ru: "Из чего складывается цена сайта в Ташкенте",
          uz: "Toshkentda sayt narxi nimalardan shakllanadi",
          en: "What determines website pricing in Tashkent",
        },
        body: {
          ru: "В 2026 году разброс цен на создание сайтов в Узбекистане огромен: от $100 за шаблон на конструкторе до $5,000+ в крупной студии. Главная разница — в архитектуре, скорости загрузки и том, способен ли сайт приводить бесплатных клиентов из Google и Яндекс.",
          uz: "2026-yilda O‘zbekistonda sayt yaratish narxlari konstruktordagi $100 lik shablondan tortib yirik studiyalardagi $5,000+ gacha farq qiladi. Asosiy farq — tezlik, arxitektura va Google/Yandex orqali bepul mijoz jalb qila olish qobiliyatidadir.",
          en: "In 2026, website pricing in Uzbekistan ranges from $100 for a basic template to $5,000+ at traditional agencies. The real difference lies in performance, technical SEO, and whether the site generates organic leads.",
        },
      },
      {
        heading: {
          ru: "Реальные вилки цен в USD на 2026 год",
          uz: "2026-yil uchun real narxlar (USD)",
          en: "Realistic 2026 USD price brackets",
        },
        body: {
          ru: "• Продающий лендинг под рекламу: $290–$450 (срок 3–5 дней).\n• Корпоративный мультиязычный сайт (RU/UZ/EN) с SEO: $590–$900 (7–10 дней).\n• Интернет-магазин с Payme/Click и каталогом: $890–$1,500 (10–14 дней).\n• Веб-приложение / SaaS / CRM с AI: от $1,200.",
          uz: "• Reklama uchun landing page: $290–$450 (3–5 kun).\n• Ko‘p tilli korporativ sayt (RU/UZ/EN) + SEO: $590–$900 (7–10 kun).\n• Payme/Click ulangan internet-do‘kon: $890–$1,500 (10–14 kun).\n• Veb-ilova / SaaS / CRM: $1,200 dan.",
          en: "• High-converting landing page: $290–$450 (3–5 days).\n• Multilingual corporate site (RU/UZ/EN) with SEO: $590–$900 (7–10 days).\n• E-commerce store with Payme/Click/Stripe: $890–$1,500 (10–14 days).\n• Custom Web App / SaaS MVP: from $1,200.",
        },
      },
      {
        heading: {
          ru: "Как AI & Vibe Coding экономит бюджет бизнеса",
          uz: "AI & Vibe Coding biznes byudjetini qanday tejaydi",
          en: "How AI & Vibe Coding reduces cost without hurting quality",
        },
        body: {
          ru: "Вместо оплаты работы 4–5 сотрудников агентства вы работаете напрямую с Full-Stack инженером, который использует AI-инструменты для ускорения вёрстки и тестов. Итог — премиальный сайт на Next.js по цене в 2–3 раза ниже студийной.",
          uz: "Agentlikdagi 4–5 xodim maoshini to‘lash o‘rniga siz AI vositalaridan professional foydalanadigan Full-Stack muhandis bilan bevosita ishlaysiz. Natijada studiya narxidan 2–3 baravar arzonroqqa Next.js sayt olasiz.",
          en: "Instead of paying for agency overhead, you work directly with a senior Full-Stack engineer using AI workflows to deliver production Next.js code at a fraction of agency cost.",
        },
      },
    ],
  },
  {
    slug: "kak-vyvesti-sayt-v-top-1-google-yandex-uzbekistan",
    date: "2026-11-15",
    readMinutes: 6,
    category: {
      ru: "SEO-продвижение",
      uz: "SEO targ‘ibot",
      en: "Technical SEO",
    },
    title: {
      ru: "Как вывести сайт в ТОП-1 Google и Яндекс в Узбекистане: чек-лист 2026",
      uz: "O‘zbekistonda saytni Google va Yandex TOP-1ga chiqarish: 2026 chek-listi",
      en: "How to Rank #1 on Google & Yandex in Uzbekistan: 2026 SEO Checklist",
    },
    excerpt: {
      ru: "Пошаговое руководство: техническое SEO, локальные сигналы для Ташкента, мультиязычность hreflang и микроразметка Schema.org.",
      uz: "Bosqichma-bosqich qo‘llanma: texnik SEO, Toshkent uchun lokal signallar, hreflang va Schema.org mikrobelgilash.",
      en: "Step-by-step checklist covering Core Web Vitals, local Tashkent SEO signals, hreflang multilingual routing, and JSON-LD.",
    },
    sections: [
      {
        heading: {
          ru: "1. Скорость загрузки и Core Web Vitals (95+ PageSpeed)",
          uz: "1. Yuklanish tezligi va Core Web Vitals (95+ PageSpeed)",
          en: "1. Page Speed & Core Web Vitals (95+ PageSpeed)",
        },
        body: {
          ru: "Google и Яндекс напрямую понижают медленные сайты в мобильной выдаче. Статическая генерация (SSG) в Next.js позволяет отдавать готовый HTML за миллисекунды, сразу обгоняя 90% конкурентов на WordPress и Tilda.",
          uz: "Google va Yandex sekin ishlaydigan saytlarni mobil qidiruvda pastga tushiradi. Next.js dagi statik generatsiya (SSG) sahifani millisoniyalarda ochib, WordPress va Tilda saytlaridan oldinga chiqish imkonini beradi.",
          en: "Both Google and Yandex penalize slow mobile experiences. Next.js static generation serves pre-rendered HTML in milliseconds, instantly outperforming bloated builders.",
        },
      },
      {
        heading: {
          ru: "2. Мультиязычность RU + UZ с правильным hreflang",
          uz: "2. To‘g‘ri hreflang bilan RU + UZ ko‘p tilliligi",
          en: "2. True Multilingual Routing (RU + UZ + EN) with hreflang",
        },
        body: {
          ru: "В Узбекистане коммерческий спрос делится между русским и узбекским языками. Если сделать отдельные URL (/ и /uz) с тегами hreflang и уникальными мета-тегами, ваш сайт начинает собирать трафик сразу по обеим языковым группам запросов.",
          uz: "O‘zbekistonda tijoriy qidiruvlar rus va o‘zbek tillari o‘rtasida bo‘linadi. Alohida URL (/ va /uz) hamda hreflang teglari orqali saytingiz har ikkala tildagi mijozlarni jalb qiladi.",
          en: "Search demand in Uzbekistan spans Russian, Uzbek, and English. Dedicated localized URLs with proper hreflang alternates let search engines index and rank every language cleanly.",
        },
      },
      {
        heading: {
          ru: "3. Schema.org, Google Business Profile и Яндекс Бизнес",
          uz: "3. Schema.org, Google Business Profile va Yandex Biznes",
          en: "3. Schema.org, Google Business Profile & Yandex Business",
        },
        body: {
          ru: "Добавьте JSON-LD разметку LocalBusiness, Service и FAQPage — это расширяет сниппет в поиске и повышает кликабельность (CTR). Обязательно подтвердите сайт в Google Search Console, Яндекс.Вебмастере и добавьте карточку компании на карты.",
          uz: "LocalBusiness, Service va FAQPage JSON-LD kodlarini qo‘shing — bu qidiruvdagi ko‘rinishni kengaytiradi. Albatta Google Search Console, Yandex Webmaster va xaritalarga qo‘shiling.",
          en: "Embed LocalBusiness, Service, and FAQPage JSON-LD to earn rich snippets. Pair this with Google Search Console, Yandex Webmaster, and verified map listings.",
        },
      },
    ],
  },
  {
    slug: "vibe-coding-dlya-biznesa-zapusk-sayta-v-3-raza-bystree",
    date: "2026-11-10",
    readMinutes: 4,
    category: {
      ru: "AI & Vibe Coding",
      uz: "AI & Vibe Coding",
      en: "AI & Vibe Coding",
    },
    title: {
      ru: "Vibe Coding в 2026: как запустить сайт или MVP для бизнеса в 3 раза быстрее",
      uz: "2026-yilda Vibe Coding: biznes sayti yoki MVPni 3 baravar tez ishga tushirish",
      en: "Vibe Coding in 2026: Launching a Business Website or MVP 3× Faster",
    },
    excerpt: {
      ru: "Почему классическая разработка по 2–3 месяца устарела и как сочетание AI + опытный Full-Stack инженер даёт бизнесу конкурентное преимущество.",
      uz: "Nima uchun 2–3 oylik klassik ishlab chiqish eskirgani va AI + tajribali Full-Stack muhandis uyg‘unligi biznesga qanday ustunlik berishi haqida.",
      en: "Why 3-month agency timelines are obsolete and how AI-assisted senior engineering gives founders an unfair speed advantage.",
    },
    sections: [
      {
        heading: {
          ru: "Что такое профессиональный Vibe Coding",
          uz: "Professional Vibe Coding nima",
          en: "What professional Vibe Coding actually means",
        },
        body: {
          ru: "Это не слепая генерация кода новичком. Профессиональный Vibe Coding — это когда инженер с коммерческим опытом проектирует архитектуру, безопасность и UX, а современные AI-модели кратно ускоряют написание компонентов, переводов и тестов.",
          uz: "Bu yangi boshlovchining ko‘r-ko‘rona kod generatsiyasi emas. Professional Vibe Coding — bu tajribali muhandis arxitektura va xavfsizlikni boshqarib, AI yordamida komponent va testlarni bir necha baravar tez yaratishidir.",
          en: "It is not blind code generation. Professional Vibe Coding pairs senior architectural oversight, security, and SEO strategy with AI execution speed.",
        },
      },
      {
        heading: {
          ru: "Главный плюс для предпринимателя — быстрая окупаемость",
          uz: "Tadbirkor uchun asosiy foyda — tez o‘zini oqlash",
          en: "The founder's advantage: faster time-to-revenue",
        },
        body: {
          ru: "Пока конкурент 2 месяца согласовывает макеты в студии, ваш сайт уже работает, индексируется в Google и принимает заявки в Telegram. Вы быстрее тестируете гипотезы и начинаете зарабатывать с первой недели.",
          uz: "Raqobatchingiz 2 oy davomida studiyada maket kelishayotgan paytda, sizning saytingiz allaqachon Googleda chiqib, Telegramga mijozlar olib kelayotgan bo‘ladi.",
          en: "While competitors spend months in agency meetings, your site is already indexed on Google and capturing leads in Telegram from week one.",
        },
      },
    ],
  },
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
