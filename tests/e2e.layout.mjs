import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = (process.env.TEST_BASE_URL || "https://tolmas-dev.vercel.app").replace(/\/$/, "");
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const SHOT_DIR = process.env.SHOT_DIR || "";

let browser;

test.before(async () => {
  browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
  });
  if (SHOT_DIR) {
    fs.mkdirSync(SHOT_DIR, { recursive: true });
  }
});

test.after(async () => {
  if (browser) await browser.close();
});

test("Desktop (1440x900): Full page layout, zero overflow, zero errors, and interactive flows on /", async () => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const consoleErrors = [];
  const failedRequests = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(err.message));
  page.on("response", (res) => {
    if (res.status() >= 400 && !res.url().includes("/api/lead")) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

  // 1. Check horizontal overflow
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  assert.ok(
    overflow.scrollWidth <= overflow.innerWidth,
    `Desktop horizontal overflow detected: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`
  );

  // 2. Check all major sections exist and have height > 100px
  for (const id of ["services", "calculator", "portfolio", "vibe", "about", "blog", "faq", "contact"]) {
    const box = await page.locator(`#${id}`).boundingBox();
    assert.ok(box && box.height > 100, `Section #${id} missing or collapsed`);
  }

  // 3. Test Interactive Calculator: read initial price, toggle urgency, verify price changes
  const priceLocator = page.locator("#calculator .text-4xl");
  const initialPriceText = (await priceLocator.textContent())?.trim();
  assert.ok(initialPriceText?.startsWith("$"), `Unexpected calculator price: ${initialPriceText}`);

  // Click "Интернет-магазин" in calculator step 1
  await page.locator("#calculator button", { hasText: "Интернет-магазин" }).click();
  const ecomPriceText = (await priceLocator.textContent())?.trim();
  assert.notEqual(ecomPriceText, initialPriceText, "Calculator price should update when changing project type");

  // Click Express urgency
  await page.locator("#calculator button", { hasText: "Экспресс" }).click();
  const expressPriceText = (await priceLocator.textContent())?.trim();
  assert.notEqual(expressPriceText, ecomPriceText, "Calculator price should update when changing urgency");

  // 4. Test Portfolio filters
  const cards = page.locator("#portfolio article");
  assert.equal(await cards.count(), 6, "Expected 6 portfolio projects in 'all' view");

  await page.locator("#portfolio button", { hasText: "E-Commerce" }).click();
  assert.equal(await cards.count(), 1, "Expected 1 E-Commerce project");

  await page.locator("#portfolio button", { hasText: "Веб-приложения & AI" }).click();
  assert.equal(await cards.count(), 3, "Expected 3 App/AI projects");

  await page.locator("#portfolio button", { hasText: "Все проекты" }).click();
  assert.equal(await cards.count(), 6, "Expected 6 projects after resetting filter");

  // 5. Test FAQ accordion
  const secondFaqBtn = page.locator("#faq button").nth(1);
  assert.equal(await secondFaqBtn.getAttribute("aria-expanded"), "false");
  await secondFaqBtn.click();
  assert.equal(await secondFaqBtn.getAttribute("aria-expanded"), "true");

  // 6. Save desktop full-page screenshot if requested
  if (SHOT_DIR) {
    await page.screenshot({ path: path.join(SHOT_DIR, "desktop-home.png"), fullPage: true });
  }

  assert.deepEqual(consoleErrors, [], `Console errors found: ${consoleErrors.join("; ")}`);
  assert.deepEqual(failedRequests, [], `Failed network requests: ${failedRequests.join("; ")}`);

  await context.close();
});

test("Multilingual pages (/uz, /en) and Blog article render cleanly with zero overflow", async () => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));

  for (const route of ["/uz", "/en", "/blog/skolko-stoit-sozdanie-sayta-v-tashkente-2026"]) {
    await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    assert.ok(
      overflow.scrollWidth <= overflow.innerWidth,
      `Overflow on ${route}: ${overflow.scrollWidth} > ${overflow.innerWidth}`
    );
    const h1 = await page.locator("h1").first().textContent();
    assert.ok(h1 && h1.trim().length > 10, `Missing H1 on ${route}`);
  }

  if (SHOT_DIR) {
    await page.screenshot({ path: path.join(SHOT_DIR, "desktop-blog.png"), fullPage: true });
  }

  assert.deepEqual(errors, [], `Page errors: ${errors.join("; ")}`);
  await context.close();
});

test("Mobile (360x800 & 390x844): Zero overflow, mobile comparison cards, sticky bar & menu drawer work", async () => {
  for (const vp of [
    { width: 360, height: 800 },
    { width: 390, height: 844 },
  ]) {
    const context = await browser.newContext({ viewport: vp, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    assert.ok(
      overflow.scrollWidth <= overflow.innerWidth,
      `Mobile (${vp.width}px) horizontal overflow: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`
    );

    // Desktop comparison table should be hidden on mobile; mobile cards should be visible
    assert.equal(await page.locator("#vibe table").isVisible(), false, "Desktop table should be hidden on mobile");
    assert.equal(
      await page.locator("#vibe", { hasText: "3–10 дней по графику" }).isVisible(),
      true,
      "Mobile comparison cards should display Tolmas Vibe Coding highlights"
    );

    // Open mobile drawer
    const menuBtn = page.locator('button[aria-label="Toggle Menu"]');
    await menuBtn.click();
    const drawerCta = page.locator("header a", { hasText: "Заказать сайт" }).last();
    assert.equal(await drawerCta.isVisible(), true, "Mobile drawer CTA should be visible after opening menu");
    await menuBtn.click();

    if (SHOT_DIR && vp.width === 360) {
      await page.locator("#vibe").scrollIntoViewIfNeeded();
      await page.screenshot({ path: path.join(SHOT_DIR, "mobile-360-vibe-fixed.png") });
    }

    assert.deepEqual(errors, [], `Mobile (${vp.width}px) page errors: ${errors.join("; ")}`);
    await context.close();
  }
});
