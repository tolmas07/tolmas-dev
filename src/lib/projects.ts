import { Locale } from "./i18n";

export interface ProjectCase {
  id: string;
  category: "business" | "ecommerce" | "app";
  badge: string;
  gradient: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  result: Record<Locale, string>;
}

export const PROJECTS: ProjectCase[] = [
  {
    id: "dom-pechati",
    category: "business",
    badge: "Tashkent Business",
    gradient: "from-sky-500/20 via-blue-600/20 to-indigo-900/30",
    tech: ["Next.js", "Tailwind CSS", "SEO", "Telegram Leads"],
    githubUrl: "https://github.com/tolmas07",
    title: {
      ru: "Дом Печати — Рекламное агентство",
      uz: "Dom Pechati — Reklama agentligi",
      en: "Dom Pechati — Advertising Agency",
    },
    subtitle: {
      ru: "Корпоративный сайт в Ташкенте",
      uz: "Toshkentdagi korporativ sayt",
      en: "Corporate Website in Tashkent",
    },
    description: {
      ru: "Коммерческий сайт наружной рекламы и полиграфии в Ташкенте с каталогом услуг, быстрым расчётом и заявками в Telegram.",
      uz: "Toshkentda tashqi reklama va poligrafiya xizmatlari uchun katalog va Telegram orqali buyurtma qabul qiluvchi sayt.",
      en: "Commercial website for an advertising and signage agency in Tashkent featuring service catalog and instant Telegram leads.",
    },
    result: {
      ru: "+40% заявок из Google",
      uz: "Googledan +40% ariza",
      en: "+40% Google leads",
    },
  },
  {
    id: "exclusive-ecommerce",
    category: "ecommerce",
    badge: "E-Commerce • 9 Pages",
    gradient: "from-emerald-500/20 via-teal-600/20 to-slate-900/30",
    tech: ["React", "TypeScript", "Cart & Filters", "Responsive UI"],
    githubUrl: "https://github.com/tolmas07/exclusive-ecommerce",
    title: {
      ru: "Exclusive — Интернет-магазин",
      uz: "Exclusive — Internet-do‘kon",
      en: "Exclusive — Full E-Commerce Store",
    },
    subtitle: {
      ru: "Полнофункциональный E-Commerce",
      uz: "To‘liq funksional E-Commerce",
      en: "9-Page Online Storefront",
    },
    description: {
      ru: "Адаптивный интернет-магазин на 9 страниц с карточками товаров, фильтрацией, избранным, корзиной и оформлением заказа.",
      uz: "9 sahifali zamonaviy internet-do‘kon: mahsulotlar katalogi, filtrlar, sevimlilar, savatcha va buyurtma rasmiylashtirish.",
      en: "Responsive 9-page e-commerce platform with product catalog, filtering, wishlist, interactive cart, and checkout flow.",
    },
    result: {
      ru: "PageSpeed 99/100",
      uz: "PageSpeed 99/100",
      en: "99/100 PageSpeed",
    },
  },
  {
    id: "nova-stream",
    category: "business",
    badge: "Awwwards SOTD",
    gradient: "from-violet-500/20 via-purple-600/20 to-indigo-950/40",
    tech: ["React", "TypeScript", "Tailwind CSS", "Motion UI"],
    githubUrl: "https://github.com/tolmas07",
    title: {
      ru: "Nova Stream — Интерактивная платформа",
      uz: "Nova Stream — Interaktiv platforma",
      en: "Nova Stream — Interactive Platform",
    },
    subtitle: {
      ru: "Мультимедийный веб-продукт",
      uz: "Multimediali veb-mahsulot",
      en: "Award-Winning Web Experience",
    },
    description: {
      ru: "Высокопроизводительная интерактивная платформа с плавными анимациями, продуманной дизайн-системой и премиальной подачей.",
      uz: "Silliq animatsiyalar, puxta dizayn tizimi va yuqori unumdorlikka ega interaktiv veb-platforma.",
      en: "High-performance multimedia web platform crafted with fluid animations, custom design system, and instant transitions.",
    },
    result: {
      ru: "Awwwards Site of the Day",
      uz: "Awwwards Site of the Day",
      en: "Awwwards Site of the Day",
    },
  },
  {
    id: "service-tracker",
    category: "app",
    badge: "Web App + GPS",
    gradient: "from-amber-500/20 via-orange-600/20 to-slate-900/30",
    tech: ["TypeScript", "GPS Tracking", "Analytics", "REST API"],
    githubUrl: "https://github.com/tolmas07/service-tracker",
    title: {
      ru: "ServiceTracker — Учёт и GPS-трекер",
      uz: "ServiceTracker — GPS va servis hisobi",
      en: "ServiceTracker — GPS & Field Service App",
    },
    subtitle: {
      ru: "SaaS-система для сервисных команд",
      uz: "Servis jamoalari uchun SaaS tizim",
      en: "Route & Service Operations SaaS",
    },
    description: {
      ru: "Веб-приложение для отслеживания маршрутов, учёта выполненных сервисных работ и контроля выездных специалистов в реальном времени.",
      uz: "Marshrutlarni kuzatish, bajarilgan servis ishlarini hisobga olish va mutaxassislarni real vaqtda nazorat qilish ilovasi.",
      en: "Web application for GPS route tracking, service job accounting, and real-time field operations management.",
    },
    result: {
      ru: "Автоматизация учёта ×3",
      uz: "Hisobni avtomatlashtirish ×3",
      en: "3x faster reporting",
    },
  },
  {
    id: "ai-browser-extension",
    category: "app",
    badge: "Multi-AI Tool",
    gradient: "from-cyan-500/20 via-blue-500/20 to-violet-900/30",
    tech: ["OpenAI", "Claude", "Gemini", "Ollama", "Chrome API"],
    githubUrl: "https://github.com/tolmas07/ai-browser-extension",
    title: {
      ru: "Multi-AI Browser Extension",
      uz: "Multi-AI Brauzer Kengaytmasi",
      en: "Multi-AI Browser Extension",
    },
    subtitle: {
      ru: "AI-интеграция и автоматизация",
      uz: "AI-integratsiya va avtomatlashtirish",
      en: "Unified LLM Browser Assistant",
    },
    description: {
      ru: "Расширение для браузера с поддержкой OpenAI, Claude, Gemini, Ollama и LM Studio — демонстрация глубокой экспертизы в AI-интеграциях.",
      uz: "OpenAI, Claude, Gemini, Ollama va LM Studio modellari bilan ishlovchi brauzer kengaytmasi.",
      en: "Browser extension uniting OpenAI, Claude, Gemini, Ollama, and LM Studio in one fast workspace.",
    },
    result: {
      ru: "6+ LLM-провайдеров",
      uz: "6+ LLM provayderlar",
      en: "6+ LLM providers",
    },
  },
  {
    id: "avtobus1",
    category: "app",
    badge: "Enterprise Frontend",
    gradient: "from-blue-500/20 via-indigo-600/20 to-slate-900/30",
    tech: ["React", "TypeScript", "Redux", "REST API"],
    liveUrl: "https://avtobus1.ru",
    title: {
      ru: "Автобус1 — Федеральная логистика",
      uz: "Avtobus1 — Federal logistika tizimi",
      en: "Avtobus1 — Federal Transport Platform",
    },
    subtitle: {
      ru: "Коммерческий опыт (Frontend)",
      uz: "Tijoriy tajriba (Frontend)",
      en: "Commercial Frontend Architecture",
    },
    description: {
      ru: "Разработка и оптимизация пользовательских интерфейсов и личных кабинетов для федеральной транспортной компании, интеграция с микросервисами.",
      uz: "Federal transport kompaniyasi uchun foydalanuvchi interfeyslari va shaxsiy kabinetlarni ishlab chiqish va optimallashtirish.",
      en: "Built and optimized customer interfaces and personal dashboards for a federal transport company with microservice APIs.",
    },
    result: {
      ru: "Высоконагруженный продакшн",
      uz: "Yuqori yuklamali tizim",
      en: "Production enterprise scale",
    },
  },
];
