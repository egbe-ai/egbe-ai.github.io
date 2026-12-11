import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createInterface } from "node:readline";
import { after, before, test } from "node:test";
import { chromium } from "playwright";

let preview;
let base;
let browser;

before(async () => {
  preview = spawn(process.execPath, ["scripts/preview.mjs"], {
    env: { ...process.env, PORT: "0" },
    stdio: ["ignore", "pipe", "inherit"],
  });
  const reader = createInterface({ input: preview.stdout });
  const [line] = await once(reader, "line", { signal: AbortSignal.timeout(10_000) });
  base = line.match(/http:\/\/127\.0\.0\.1:(\d+)/)?.[0];
  assert.ok(base);
  browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || undefined });
});

after(async () => {
  await browser?.close();
  preview?.kill();
});

async function openPage(t, options) {
  const page = await browser.newPage(options);
  t.after(() => page.context().close());
  const outside = [];
  await page.route(/^https:\/\//, async (route) => {
    const url = new URL(route.request().url());
    outside.push(url.hostname + url.pathname);
    if (url.hostname === "dashboard.egbe.ai") {
      return route.fulfill({ contentType: "text/html", body: "<title>Mock Dashboard</title>" });
    }
    const body = url.hostname === "analytics.hz.egbe.dev" && url.pathname === "/script.js"
      ? "window.umami={identify:function(id){window.__testUmamiIdentified=id}}"
      : "";
    return route.fulfill({ contentType: url.hostname === "fonts.googleapis.com" ? "text/css" : "text/javascript", body });
  });
  return { page, outside };
}

test("the landing preserves the install flow, consent, attribution and Umami identity", async (t) => {
  const { page, outside } = await openPage(t, { timezoneId: "Europe/Lisbon" });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
  await page.goto(base + "/?utm_source=landing-test&utm_medium=integration&gclid=synthetic");
  await page.waitForFunction(() => typeof window.openLinkedFaq === "function");

  const banner = page.getByRole("dialog", { name: /We use analytics/ });
  await banner.waitFor();
  const cta = page.getByRole("link", { name: "Sign up", exact: true }).first();
  const before = new URL(await cta.getAttribute("href"));
  assert.equal(before.hostname, "dashboard.egbe.ai");
  assert.equal(before.searchParams.get("utm_source"), null);
  assert.equal(before.searchParams.get("gclid"), null);
  const trackers = () => outside.filter((name) => /googletagmanager|analytics\.hz\.egbe/.test(name));
  assert.deepEqual(trackers(), []);

  await banner.getByRole("button", { name: "Decline" }).click();
  assert.equal(await page.evaluate(() => localStorage.getItem("egbe_vid")), null);
  assert.deepEqual(trackers(), []);

  const install = page.getByRole("button", { name: "Install with your agent" });
  await install.click();
  const dialog = page.getByRole("dialog", { name: "Give your agent Egbe" });
  await dialog.getByRole("button", { name: "Copy message" }).click();
  await dialog.getByRole("button", { name: "Copied" }).waitFor();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /docs\.egbe\.ai\/start\/connect-agent\.md/);
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  await page.getByRole("link", { name: "No agent yet?" }).click();
  assert.equal(await page.locator("#no-agent").evaluate((detail) => detail.open), true);

  await page.getByRole("link", { name: "Cookie settings" }).click();
  await banner.getByRole("button", { name: "Accept" }).click();
  await page.waitForFunction(() => Boolean(window.__egbeVid && window.__testUmamiIdentified === window.__egbeVid && typeof window.egbeDashboardUrl === "function"));
  const after = new URL(await cta.getAttribute("href"));
  assert.equal(after.searchParams.get("utm_source"), "landing-test");
  assert.equal(after.searchParams.get("gclid"), "synthetic");
  assert.equal(after.searchParams.get("vid"), await page.evaluate(() => window.__egbeVid));
  for (const uri of ["www.googletagmanager.com/gtag/js", "analytics.hz.egbe.dev/script.js", "analytics.hz.egbe.dev/recorder.js"]) {
    assert.equal(trackers().filter((request) => request === uri).length, 1, uri);
  }
  assert.deepEqual(errors, []);
});

test("blog hub and full article can be read and navigated on mobile without JS", async (t) => {
  const { page } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  await page.goto(base + "/");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Blog", exact: true }).click();
  assert.equal(new URL(page.url()).pathname, "/blog/");
  await page.getByRole("heading", { name: "Egbe Blog." }).waitFor();
  await page.getByRole("link", { name: /Bring your own AI agent/ }).click();
  await page.getByRole("heading", { level: 1, name: /Bring your own AI agent/ }).waitFor();
  await page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: "Verify with a real task" }).click();
  assert.equal(new URL(page.url()).hash, "#verify-your-setup");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
  assert.equal(await page.getByRole("link", { name: "Read the Quickstart" }).getAttribute("href"), "https://docs.egbe.ai/start/quickstart/");
});

test("GitHub Pages fallback keeps promo redirects and search attribution", async (t) => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon" });
  await page.goto(base + "/p/DEC%20TEST?utm_source=qa&keep=1#start");
  await page.waitForURL("https://dashboard.egbe.ai/**");
  const promo = new URL(page.url());
  assert.equal(promo.searchParams.get("promo"), "DEC TEST");
  assert.equal(promo.searchParams.get("utm_source"), null);
  assert.equal(promo.searchParams.get("keep"), "1");
  assert.equal(promo.hash, "#start");

  await page.addInitScript(() => {
    if (location.hostname === "127.0.0.1") {
      localStorage.setItem("egbe_consent", JSON.stringify({ choice: "granted", at: Date.now() }));
    }
  });
  await page.goto(base + "/p/DEC%20TEST?utm_source=qa&keep=1#start");
  await page.waitForURL("https://dashboard.egbe.ai/**");
  assert.equal(new URL(page.url()).searchParams.get("utm_source"), "qa");

  await page.goto(base + "/iia/?utm_source=workshop");
  await page.waitForURL("https://dashboard.egbe.ai/**");
  const iia = new URL(page.url());
  assert.equal(iia.searchParams.get("promo"), "IIA");
  assert.equal(iia.searchParams.get("utm_source"), "workshop");
});
