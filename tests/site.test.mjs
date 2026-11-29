import test from "node:test";
import assert from "node:assert/strict";

const BASE_URL = (process.env.TEST_BASE_URL || "https://tolmas-dev.vercel.app").replace(/\/$/, "");

const BLOG_SLUGS = [
  "skolko-stoit-sozdanie-sayta-v-tashkente-2026",
  "kak-vyvesti-sayt-v-top-1-google-yandex-uzbekistan",
  "vibe-coding-dlya-biznesa-zapusk-sayta-v-3-raza-bystree",
];

const HOME_ROUTES = [
  { path: "/", lang: "ru", mustContain: ["Толмасбек Муртазоев", "Калькулятор", "$290"] },
  { path: "/uz", lang: "uz", mustContain: ["Tolmasbek Murtazoyev", "Kalkulyator", "$290"] },
  { path: "/en", lang: "en", mustContain: ["Tolmasbek Murtazoev", "Calculator", "$290"] },
];

test("Home pages (RU, UZ, EN) return 200 with full SEO metadata and JSON-LD", async () => {
  for (const route of HOME_ROUTES) {
    const res = await fetch(`${BASE_URL}${route.path}`);
    assert.equal(res.status, 200, `Expected 200 for ${route.path}, got ${res.status}`);
    const html = await res.text();

    // Basic SEO tags
    assert.match(html, /<title>[^<]+<\/title>/, `Missing <title> on ${route.path}`);
    assert.match(html, /name="description"/, `Missing meta description on ${route.path}`);
    assert.match(html, /rel="canonical"/, `Missing canonical on ${route.path}`);
    assert.match(html, /hrefLang="ru"|hreflang="ru"/i, `Missing hreflang=ru on ${route.path}`);
    assert.match(html, /hrefLang="uz"|hreflang="uz"/i, `Missing hreflang=uz on ${route.path}`);
    assert.match(html, /hrefLang="en"|hreflang="en"/i, `Missing hreflang=en on ${route.path}`);
    assert.match(html, /og:title/, `Missing og:title on ${route.path}`);

    // Structured Data (Schema.org JSON-LD)
    assert.match(html, /application\/ld\+json/, `Missing JSON-LD on ${route.path}`);
    assert.match(html, /"ProfessionalService"/, `Missing ProfessionalService schema on ${route.path}`);
    assert.match(html, /"FAQPage"/, `Missing FAQPage schema on ${route.path}`);
    assert.match(html, /"Person"/, `Missing Person schema on ${route.path}`);

    // Key localized content
    for (const phrase of route.mustContain) {
      assert.ok(
        html.includes(phrase),
        `Expected "${phrase}" in HTML of ${route.path}`
      );
    }
  }
});

test("All 9 localized SEO blog pages return 200 with Article JSON-LD", async () => {
  const prefixes = ["", "/uz", "/en"];
  for (const prefix of prefixes) {
    for (const slug of BLOG_SLUGS) {
      const path = `${prefix}/blog/${slug}`;
      const res = await fetch(`${BASE_URL}${path}`);
      assert.equal(res.status, 200, `Expected 200 for ${path}, got ${res.status}`);
      const html = await res.text();
      assert.match(html, /"Article"/, `Missing Article JSON-LD on ${path}`);
      assert.match(html, /rel="canonical"/, `Missing canonical on ${path}`);
    }
  }
});

test("Technical SEO endpoints (sitemap.xml, robots.txt, manifest, opengraph-image) work", async () => {
  const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
  assert.equal(sitemapRes.status, 200);
  const sitemapXml = await sitemapRes.text();
  assert.match(sitemapXml, /<urlset/);
  assert.ok(sitemapXml.includes("/uz"), "Sitemap should contain /uz");
  assert.ok(sitemapXml.includes("/en"), "Sitemap should contain /en");
  assert.ok(sitemapXml.includes(BLOG_SLUGS[0]), "Sitemap should contain blog articles");

  const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
  assert.equal(robotsRes.status, 200);
  const robotsTxt = await robotsRes.text();
  assert.match(robotsTxt, /Sitemap:/i);
  assert.match(robotsTxt, /Disallow:\s*\/api\//i);

  const manifestRes = await fetch(`${BASE_URL}/manifest.webmanifest`);
  assert.equal(manifestRes.status, 200);
  const manifest = await manifestRes.json();
  assert.ok(manifest.name, "Manifest should have a name");

  const ogRes = await fetch(`${BASE_URL}/opengraph-image`);
  assert.equal(ogRes.status, 200);
  assert.match(ogRes.headers.get("content-type") || "", /image\/png/);
});

test("POST /api/lead validates empty input (400) and silently drops honeypot spam (200)", async () => {
  const badRes = await fetch(`${BASE_URL}/api/lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "", contact: "" }),
  });
  assert.equal(badRes.status, 400);

  const spamRes = await fetch(`${BASE_URL}/api/lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Bot",
      contact: "bot@spam.test",
      website: "https://spam.example",
    }),
  });
  assert.equal(spamRes.status, 200);
  const spamJson = await spamRes.json();
  assert.equal(spamJson.ok, true);
  assert.equal(spamJson.delivered, undefined, "Honeypot should not trigger delivery");
});
