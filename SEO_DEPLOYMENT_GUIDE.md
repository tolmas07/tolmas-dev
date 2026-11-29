# План запуска и выхода в ТОП-1 Google и Яндекс (Ташкент & СНГ)

Ваш сайт уже включает 100% технической SEO-базы (SSG на Next.js, `sitemap.xml`, `robots.txt`, `hreflang` RU/UZ/EN, `Schema.org` LocalBusiness + Person + OfferCatalog + FAQPage + Article, динамический OpenGraph). Чтобы реально выйти в первые строчки поиска и получать бесплатные заказы, выполните эти 6 шагов после деплоя:

## 1. Деплой на Vercel (бесплатно, 2 минуты)
1. Запушьте этот репозиторий на GitHub (`tolmas07`).
2. Зайдите на [vercel.com](https://vercel.com), нажмите **Add New Project** → выберите репозиторий.
3. В **Environment Variables** добавьте переменные из `.env.example` (особенно `NEXT_PUBLIC_SITE_URL`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`).

## 2. Подключение домена `.uz` (сильнейший сигнал для Узбекистана!)
- Купите домен в зоне `.uz` (например `tolmas.uz`, `tolmasdev.uz` или `webtolmas.uz`) — Google и Яндекс отдают локальному `.uz` домену приоритет по запросам «создание сайтов Ташкент» / «Toshkentda sayt yaratish».
- Привяжите домен в Vercel → Settings → Domains (SSL выпишется автоматически).

## 3. Подключение Telegram-бота для мгновенных заявок
1. Откройте `@BotFather` в Telegram → `/newbot` → скопируйте токен в `TELEGRAM_BOT_TOKEN`.
2. Откройте `@userinfobot` → скопируйте ваш ID в `TELEGRAM_CHAT_ID`.
3. Напишите вашему новому боту `/start`. Теперь каждая заявка с сайта и калькулятора будет мгновенно прилетать вам в Telegram!

## 4. Google Search Console + Яндекс.Вебмастер
1. Добавьте домен в [Google Search Console](https://search.google.com/search-console) и [Яндекс.Вебмастер](https://webmaster.yandex.ru/).
2. Отправьте карту сайта: `https://ваш-домен.uz/sitemap.xml`.
3. Вставьте мета-теги верификации в `NEXT_PUBLIC_GOOGLE_VERIFICATION` и `NEXT_PUBLIC_YANDEX_VERIFICATION`.

## 5. Локальное SEO в Ташкенте (даёт первые бесплатные звонки и лиды!)
- Создайте карточку **Google Business Profile** (Google Карты) и **Яндекс Бизнес** (Яндекс Карты) с категорией «Разработка сайтов / Веб-студия», укажите адрес в Ташкенте, ссылку на ваш сайт, портфолио и попросите 5–10 первых клиентов/знакомых оставить честные отзывы с ключевыми словами («заказывали сайт в Ташкенте у Толмаса»).
- Добавьте ссылку на ваш новый сайт в профили: GitHub (`tolmas07`), Kwork (`kwork.ru/user/tolmas`), Instagram (`@tolmas_prvt`), Telegram-канал/био, Behance/Dribbble. Это даст качественные обратные ссылки (backlinks).

## 6. Контент-план для роста в ТОП-1
- Раз в 1–2 недели добавляйте новую статью в `src/lib/blog.ts` под реальные запросы клиентов («создание сайта для клиники Ташкент», «подключение Payme и Click на сайт», «сайт для ресторана под ключ»).
