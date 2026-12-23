import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile, writeFile } from "node:fs/promises";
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
  browser = await chromium.launch({
    channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || undefined,
    // Include a real scrollbar gutter when checking viewport-relative layouts.
    ignoreDefaultArgs: ["--hide-scrollbars"],
    args: ["--disable-features=OverlayScrollbar"],
  });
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

test("a consented article entry carries its public path and source to owned sign-in links", async (t) => {
  const context = await browser.newContext({ timezoneId: "Europe/Lisbon" });
  t.after(() => context.close());
  const page = await context.newPage();
  const article = "/blog/market-research-for-founders/";
  await context.route(/^https:\/\//, async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === "https://egbe.ai") {
      const local = await route.fetch({ url: base + url.pathname + url.search });
      await route.fulfill({ response: local });
    } else if (url.origin === "https://dashboard.egbe.ai" || url.origin === "https://docs.egbe.ai") {
      await route.fulfill({ contentType: "text/html", body: "<title>Owned receiver</title>" });
    } else {
      await route.fulfill({ contentType: "text/javascript", body: "" });
    }
  });

  await page.goto(`https://egbe.ai${article}?utm_source=guide&gclid=synthetic&email=private@example.test#summary`, {
    referer: "https://chatgpt.com/",
  });
  await page.getByRole("button", { name: "Accept" }).click();
  const cookies = await context.cookies("https://dashboard.egbe.ai");
  const saved = cookies.find(({ name }) => name === "egbe_first_touch");
  assert.ok(saved);
  const first = JSON.parse(decodeURIComponent(saved.value));
  assert.equal(first.landing_path, article.slice(0, -1));
  assert.equal(first.egbe_ref, "chatgpt.com");
  assert.equal(first.gclid, "synthetic");
  assert.doesNotMatch(saved.value, /private|summary/);

  await context.clearCookies({ name: "egbe_first_touch" });
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Docs" }).click();
  const docs = new URL(page.url());
  assert.equal(docs.origin, "https://docs.egbe.ai");
  const forwarded = JSON.parse(docs.searchParams.get("egbe_entry"));
  assert.deepEqual(Object.keys(forwarded).sort(), ["egbe_ref", "landing_path", "seen_at", "sent_at", "tags"]);
  assert.equal(forwarded.landing_path, first.landing_path);
  assert.equal(forwarded.egbe_ref, first.egbe_ref);
  assert.equal(forwarded.seen_at, first.seen_at);
  assert.deepEqual(forwarded.tags, { gclid: "synthetic", utm_source: "guide" });

  await page.goBack();
  await page.getByRole("link", { name: "Sign up" }).first().click();
  assert.equal(new URL(page.url()).origin, "https://dashboard.egbe.ai");
  assert.equal(JSON.parse(new URL(page.url()).searchParams.get("egbe_entry")).landing_path, first.landing_path);
  await page.goBack();
  await page.getByRole("link", { name: "Cookie settings" }).click();
  await page.getByRole("button", { name: "Decline" }).click();
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Docs" }).click();
  assert.equal(new URL(page.url()).searchParams.has("egbe_entry"), false);
  assert.equal((await context.cookies("https://dashboard.egbe.ai")).some(({ name }) => name === "egbe_first_touch"), false);
});

test("first public entry survives an untagged visit and keeps later AI arrival separate", async (t) => {
  const firstPath = "/blog/market-research-for-founders";
  const aiPath = "/blog/polsia-alternatives";
  const cookieName = "egbe_first_public_entry";
  async function journey() {
    const context = await browser.newContext({ timezoneId: "Europe/Lisbon" });
    t.after(() => context.close());
    await context.route(/^https:\/\//, async (route) => {
      const url = new URL(route.request().url());
      if (url.origin === "https://egbe.ai") {
        return route.fulfill({ response: await route.fetch({ url: base + url.pathname + url.search }) });
      }
      return route.fulfill({ contentType: url.hostname === "dashboard.egbe.ai" ? "text/html" : "text/javascript", body: "" });
    });
    const page = await context.newPage();
    async function land(path, referrer) {
      await page.goto(`https://egbe.ai${path}`, referrer ? { referer: referrer } : undefined);
      await page.waitForFunction(() => typeof window.egbeAttributionDecision === "function");
    }
    async function entry() {
      const cookie = (await context.cookies("https://dashboard.egbe.ai")).find(({ name }) => name === cookieName);
      return cookie ? JSON.parse(decodeURIComponent(cookie.value)) : null;
    }
    async function snapshot({ click = true } = {}) {
      if (click) await page.getByRole("link", { name: "Sign up" }).first().click();
      const cookies = await context.cookies("https://dashboard.egbe.ai");
      const attributionCookies = cookies.filter(({ name }) => name.startsWith("egbe_attribution_")
        || name === cookieName || name === "egbe_first_touch");
      return {
        cookie: attributionCookies.map(({ name, value }) => `${name}=${value}`).join("; "),
        url: click ? page.url() : "https://dashboard.egbe.ai/login",
        referrer: click ? await page.evaluate(() => document.referrer) : "https://egbe.ai/",
      };
    }
    return { context, page, land, entry, snapshot };
  }

  const returning = await journey();
  await returning.land(`${firstPath}/?irrelevant=private#fragment`);
  await returning.page.getByRole("button", { name: "Accept" }).click();
  const recorded = await returning.entry();
  assert.equal(recorded.landing_path, firstPath);
  assert.equal(recorded.egbe_ref, null);
  assert.doesNotMatch(JSON.stringify(recorded), /private|fragment/);
  const initial = await returning.snapshot({ click: false });
  await returning.land(`${aiPath}/`, "https://chatgpt.com/");
  const later = await returning.entry();
  assert.equal(later.seen_at, recorded.seen_at);
  assert.equal(later.exp, recorded.exp);
  assert.equal(later.later_referral.egbe_ref, "chatgpt.com");
  const returned = await returning.snapshot();

  const firstAi = await journey();
  await firstAi.land(`${aiPath}/`, "https://chatgpt.com/");
  await firstAi.page.getByRole("button", { name: "Accept" }).click();
  const originalAi = await firstAi.entry();
  assert.equal(originalAi.egbe_ref, "chatgpt.com");
  await firstAi.page.reload();
  await firstAi.page.waitForFunction(() => typeof window.egbeAttributionDecision === "function");
  assert.deepEqual(await firstAi.entry(), originalAi);
  const fresh = await firstAi.snapshot();

  const lost = await journey();
  await lost.land(`${firstPath}/`);
  await lost.page.getByRole("button", { name: "Accept" }).click();
  assert.ok(await lost.entry());
  await lost.context.clearCookies({ name: cookieName });
  await lost.land(`${aiPath}/`, "https://chatgpt.com/");
  assert.equal(await lost.entry(), null);
  await lost.page.getByRole("link", { name: "Cookie settings" }).click();
  await lost.page.getByRole("button", { name: "Accept" }).click();
  assert.equal(await lost.entry(), null, "reaffirming the grant cannot turn a later visit into a first entry");

  const paid = await journey();
  await paid.land(`${firstPath}/?gclid=synthetic`, "https://chatgpt.com/");
  await paid.page.getByRole("button", { name: "Accept" }).click();
  assert.equal((await paid.entry()).paid, true);
  assert.equal((await paid.entry()).entry_signal, "google_ads");
  assert.doesNotMatch(JSON.stringify(await paid.entry()), /synthetic/);
  await paid.land(`${aiPath}/`, "https://chatgpt.com/");
  assert.equal((await paid.entry()).later_referral.egbe_ref, "chatgpt.com");
  await paid.page.getByRole("link", { name: "Cookie settings" }).click();
  await paid.page.getByRole("button", { name: "Decline" }).click();
  assert.equal(await paid.entry(), null);

  const x = await journey();
  const xLink = "/?utm_source=x&utm_medium=social&utm_campaign=profile";
  await x.land(xLink, "https://t.co/");
  assert.equal(await x.entry(), null);
  await x.page.getByRole("button", { name: "Accept" }).click();
  assert.equal((await x.entry()).entry_signal, "x_profile");
  assert.doesNotMatch(JSON.stringify(await x.entry()), /utm_source|utm_medium|utm_campaign/);
  await x.land(`${aiPath}/?gclid=synthetic-later`, "https://chatgpt.com/");
  assert.equal((await x.entry()).entry_signal, "x_profile");

  const directory = await journey();
  await directory.land("/?utm_source=peerpush", "https://peerpush.com/");
  await directory.page.getByRole("button", { name: "Accept" }).click();
  assert.equal((await directory.entry()).entry_signal, "peerpush");

  for (const [path, referrer] of [
    [xLink, "https://egbe.ai/x/"],
    [xLink, "https://chatgpt.com/"],
    [xLink + "&utm_campaign=unverified", "https://t.co/"],
    ["/?utm_source=threads&utm_medium=social&utm_campaign=profile", "https://l.threads.com/"],
    ["/?utm_source=peerpush", undefined],
    ["/?fbclid=ambiguous", "https://facebook.com/"],
    ["/?utm_source=google&utm_medium=cpc", "https://google.com/"],
  ]) {
    const unverified = await journey();
    await unverified.land(path, referrer);
    await unverified.page.getByRole("button", { name: "Accept" }).click();
    assert.equal((await unverified.entry())?.entry_signal, undefined);
  }

  if (process.env.EGBE_FIRST_ENTRY_BROWSER_FIXTURE) {
    await writeFile(process.env.EGBE_FIRST_ENTRY_BROWSER_FIXTURE, JSON.stringify({ initial, returned, fresh }));
  }
});

test("the first consented Website or Docs surface survives public navigation and Dashboard entry", async (t) => {
  const website = "https://egbe.ai";
  const docs = "https://docs.egbe.ai";
  const dashboard = "https://dashboard.egbe.ai";
  const blog = website + "/blog/market-research-for-founders/";
  const cookieName = "egbe_first_public_entry";
  const docsPath = process.env.EGBE_DOCS_ENTRY_HTML;
  const docsRoot = docsPath ? await readFile(docsPath, "utf8") : null;
  function docsFixture(canonical) {
    return `<!doctype html><link rel="canonical" href="${canonical}">
      <script defer src="${website}/attribution.js?v=8"></script>
      <script defer src="${website}/consent.js?v=3" data-egbe-attribution-only></script>
      <script type="text/plain" data-consent>window.egbeRememberTouch?.();</script>`;
  }
  const arrivals = {};
  for (const [name, first, next, choice, surface, path, target] of [
    ["websiteRoot", website + "/", null, "Accept", "website", "/", "/new"],
    ["docsRoot", docs + "/", null, "Accept", "docs", "/", "/settings/connections"],
    ["blogThenDocs", blog, docs + "/", "Accept", "website", "/blog/market-research-for-founders", "/new"],
    ["docsThenBlog", docs + "/", blog, "Accept", "docs", "/", "/settings/connections"],
    ["wrongCanonical", docs + "/?canonical-mismatch", null, "Accept", undefined, "/", "/new"],
    ["refused", docs + "/", null, "Decline", undefined, undefined, "/new"],
    ["undecided", website + "/", null, null, undefined, undefined, "/settings/connections"],
  ]) {
    const context = await browser.newContext({ timezoneId: "Europe/Lisbon", serviceWorkers: "block" });
    t.after(() => context.close());
    await context.route(/^https:\/\//, async (route) => {
      const url = new URL(route.request().url());
      if (url.origin === website) {
        return route.fulfill({ response: await route.fetch({ url: base + url.pathname + url.search }) });
      }
      if (url.origin === docs && route.request().isNavigationRequest()) {
        const body = url.search ? docsFixture(website + "/") : docsRoot ?? docsFixture(docs + "/");
        return route.fulfill({ contentType: "text/html", body });
      }
      return route.fulfill({ contentType: route.request().isNavigationRequest() ? "text/html" : "text/javascript", body: "" });
    });
    const page = await context.newPage();
    const cookieEntry = async () => {
      const cookie = (await context.cookies(dashboard)).find(({ name }) => name === cookieName);
      return cookie ? JSON.parse(decodeURIComponent(cookie.value)) : undefined;
    };
    await page.goto(first, { referer: "https://www.google.com/", waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Accept" }).waitFor();
    if (choice) await page.getByRole("button", { name: choice }).click();
    const entry = await cookieEntry();
    assert.equal(entry?.landing_surface, surface, name);
    assert.equal(entry?.landing_path, path, name);
    if (entry) assert.equal(entry.egbe_ref, "google.com", name);
    if (next) {
      await page.goto(next, { referer: first, waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => typeof window.egbeAttributionDecision === "function");
      assert.deepEqual(await cookieEntry(), entry, name);
    }
    await page.goto(dashboard + target, { referer: next ?? first });
    const cookies = await context.cookies(page.url());
    arrivals[name] = {
      cookie: cookies.map(({ name, value }) => `${name}=${value}`).join("; "),
      url: page.url(),
      referrer: await page.evaluate(() => document.referrer),
    };
    await context.close();
  }
  if (process.env.EGBE_SURFACE_BROWSER_FIXTURE) {
    await writeFile(process.env.EGBE_SURFACE_BROWSER_FIXTURE, JSON.stringify(arrivals));
  }
});

test("numbered Website entries keep the first canonical route through Docs and Dashboard", async (t) => {
  const website = "https://egbe.ai";
  const docs = "https://docs.egbe.ai";
  const dashboard = "https://dashboard.egbe.ai";
  const pageTwo = "/blog/page/2/";
  const arrivals = {};
  const cases = [
    { name: "direct", start: website + pageTwo, path: "/blog/page/2", forward: true },
    { name: "hub", start: website + "/blog/", path: "/blog", forward: true },
    { name: "tagged", start: website + pageTwo + "?ignored=private#private", path: "/blog/page/2" },
    { name: "crossHost", start: docs + pageTwo, path: null },
    { name: "refused", start: website + pageTwo, choice: "Decline" },
    { name: "undecided", start: website + pageTwo, choice: null },
    { name: "pageOne", start: website + "/blog/page/1/", path: null, replacePage: true },
    { name: "leadingZero", start: website + "/blog/page/02/", path: null, replacePage: true },
    { name: "unpublished", start: website + "/blog/page/99/", path: null, replacePage: true },
  ];
  for (const { name, start, path, forward, replacePage, choice = "Accept" } of cases) {
    const context = await browser.newContext({ timezoneId: "Europe/Lisbon", serviceWorkers: "block" });
    t.after(() => context.close());
    await context.route(/^https:\/\//, async (route) => {
      const url = new URL(route.request().url());
      if (url.origin === website) {
        const response = await route.fetch({ url: base + (replacePage && url.pathname === new URL(start).pathname ? pageTwo : url.pathname) + url.search });
        return route.fulfill({ response });
      }
      if (url.origin === docs && route.request().isNavigationRequest()) {
        if (url.searchParams.has("egbe_entry")) await context.clearCookies({ name: "egbe_first_touch" });
        const canonical = url.pathname === pageTwo ? website + pageTwo : docs + "/";
        return route.fulfill({ contentType: "text/html", body: '<!doctype html><link rel="canonical" href="' + canonical + '">' +
          '<script defer src="' + website + '/attribution.js?v=9"></script>' +
          '<script defer src="' + website + '/consent.js?v=3" data-egbe-attribution-only></script>' +
          '<script type="text/plain" data-consent>window.egbeRememberTouch?.();</script>' +
          '<a href="' + dashboard + '/new">Open Dashboard</a>' });
      }
      return route.fulfill({ contentType: route.request().isNavigationRequest() ? "text/html" : "text/javascript", body: "" });
    });
    const page = await context.newPage();
    const cookieEntry = async () => {
      const cookie = (await context.cookies(dashboard)).find(({ name }) => name === "egbe_first_public_entry");
      return cookie ? JSON.parse(decodeURIComponent(cookie.value)) : undefined;
    };
    await page.goto(start, { referer: "https://www.google.com/search?q=synthetic-secret" });
    await page.getByRole("button", { name: "Accept" }).waitFor();
    if (choice) await page.getByRole("button", { name: choice }).click();
    const first = await cookieEntry();
    assert.equal(first?.landing_path, path, name);
    if (first) {
      assert.equal(first.egbe_ref, "google.com", name);
      assert.equal(first.landing_surface, path ? "website" : undefined, name);
      assert.doesNotMatch(JSON.stringify(first), /private|synthetic-secret/);
    }
    if (!forward) continue;
    if (name === "hub") await page.locator("a[rel=next]").click();
    await page.locator(".blog-card").first().click();
    await page.locator(".blog-prose").waitFor();
    assert.deepEqual(await cookieEntry(), first, name);
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Docs" }).click();
    assert.equal(JSON.parse(new URL(page.url()).searchParams.get("egbe_entry"))?.landing_path, path, name);
    await page.waitForFunction(() => document.cookie.includes("egbe_first_touch="));
    await page.getByRole("link", { name: "Open Dashboard" }).click();
    assert.equal(JSON.parse(new URL(page.url()).searchParams.get("egbe_entry"))?.landing_path, path, name);
    assert.deepEqual(await cookieEntry(), first, name);
    arrivals[name] = {
      url: page.url(),
      referrer: await page.evaluate(() => document.referrer),
      cookie: (await context.cookies(dashboard)).map(({ name, value }) => name + "=" + value).join("; "),
    };
  }
  if (process.env.EGBE_PAGINATION_BROWSER_FIXTURE) {
    await writeFile(process.env.EGBE_PAGINATION_BROWSER_FIXTURE, JSON.stringify(arrivals));
  }
});

test("first entry credits only a consented, corroborated editorial publisher link", async (t) => {
  const site = "https://egbe.ai";
  const article = "/blog/ai-agent-google-ads";
  const calculator = "/tools/google-ads-budget-calculator";
  const entries = [article, calculator].flatMap((landingPath, pathIndex) =>
    ["bulletin.example", "digest.example"].map((publisherHost, hostIndex) => ({
      id: `editorial_fixture${pathIndex}${hostIndex}`, landingPath, publisherHost, verifiedFrom: "2026-01-01T00:00:00Z",
    })),
  );
  const linkFor = ({ landingPath, id }) => `${site}${landingPath}/#egbe-editorial=${id}`;
  const cookieName = "egbe_first_public_entry";
  const [first, second] = entries;

  async function journey(target, {
    host = first.publisherHost, referrerPolicy = "strict-origin", follow = target, approvals = entries, failed = false,
  } = {}) {
    const redirect = follow === `${site}/editorial-hop/`;
    const context = await browser.newContext({
      timezoneId: "Europe/Lisbon",
      // The loopback preview cannot proxy CONNECT. Even a missed interception
      // must fail locally instead of reaching a deployed document.
      ...(redirect ? { offline: true, serviceWorkers: "block", proxy: { server: base, bypass: "127.0.0.1" } } : {}),
    });
    t.after(() => context.close());
    const page = await context.newPage();
    const local = new Set();
    if (redirect) {
      // Playwright routes only the first URL in a redirect chain. Intercept
      // the destination document in Chromium itself, with the network offline.
      const session = await context.newCDPSession(page);
      const destination = site + article + "/";
      const body = await readFile(new URL("../out" + article + "/index.html", import.meta.url), "base64");
      session.on("Fetch.requestPaused", async ({ requestId, request }) => {
        assert.equal(request.url, destination);
        local.add(article + "/");
        await session.send("Fetch.fulfillRequest", {
          requestId, responseCode: 200, body,
          responseHeaders: [{ name: "Content-Type", value: "text/html; charset=utf-8" }],
        });
      });
      await session.send("Fetch.enable", { patterns: [{ urlPattern: destination, resourceType: "Document" }] });
    }
    await context.route(/^https:\/\//, async (route) => {
      const url = new URL(route.request().url());
      if (url.origin === site) {
        if (url.pathname === "/editorial-hop/") return route.fulfill({ status: 302, headers: { location: target } });
        if (url.pathname === "/attribution.js") {
          if (failed) return route.abort();
          const response = await route.fetch({ url: base + url.pathname + url.search });
          if (redirect && response.ok()) local.add(url.pathname);
          const script = await response.text();
          const approvalList = /var EDITORIAL_PLACEMENTS = \[[\s\S]*?\];/;
          assert.match(script, approvalList);
          return route.fulfill({ contentType: "text/javascript", body: script.replace(
            approvalList, `var EDITORIAL_PLACEMENTS = ${JSON.stringify(approvals)};`,
          ) });
        }
        const response = await route.fetch({ url: base + url.pathname + url.search });
        if (redirect && response.ok() && !route.request().isNavigationRequest()) local.add(url.pathname);
        return route.fulfill({ response });
      }
      if (url.hostname === host) {
        return route.fulfill({ contentType: "text/html", headers: { "Referrer-Policy": referrerPolicy },
          body: `<a href="${follow}">Published link</a>` });
      }
      if (url.hostname === "wrapper.example") {
        return route.fulfill({ contentType: "text/html", body: `<a href="${target}">Continue</a>` });
      }
      if (url.hostname === "dashboard.egbe.ai") return route.fulfill({ contentType: "text/html", body: "Dashboard" });
      const body = url.hostname === "analytics.hz.egbe.dev" && url.pathname === "/script.js"
        ? "window.trackerArrival = location.href" : "";
      return route.fulfill({ contentType: "text/javascript", body });
    });

    async function land() {
      if (!host) await page.goto(target);
      else {
        await page.goto(`https://${host}/reviewed-article`);
        await page.getByRole("link", { name: "Published link" }).click();
        if (follow.startsWith("https://wrapper.example/")) await page.getByRole("link", { name: "Continue" }).click();
      }
      await page.waitForFunction(() => typeof window.egbeAttributionDecision === "function");
      if (redirect) {
        const [referrer, hops] = await page.evaluate(() => [
          document.referrer, performance.getEntriesByType("navigation")[0].redirectCount,
        ]);
        assert.equal(referrer, `https://${host}/`);
        assert.equal(hops, 1);
        for (const path of [article + "/", "/attribution.js", "/consent.js", "/site-integrations.js"]) {
          assert.ok(local.has(path), path);
        }
        assert.ok([...local].some(path => path.endsWith(".css")));
        assert.equal(await entry(), null);
      }
    }
    const accept = () => page.getByRole("button", { name: "Accept" }).click();
    const cookies = () => context.cookies("https://dashboard.egbe.ai");
    async function entry() {
      const value = (await cookies()).find(({ name }) => name === cookieName)?.value;
      return value ? JSON.parse(decodeURIComponent(value)) : null;
    }
    return { context, page, land, accept, cookies, entry };
  }

  const exported = [];
  for (const approval of entries) {
    const journeyCase = await journey(linkFor(approval), { host: approval.publisherHost });
    await journeyCase.land();
    assert.equal(await journeyCase.entry(), null);
    await journeyCase.accept();
    const entry = await journeyCase.entry();
    assert.deepEqual({ ...entry, seen_at: null, exp: null }, {
      landing_path: approval.landingPath, landing_surface: "website", seen_at: null, exp: null, egbe_ref: approval.publisherHost,
      paid: false, campaign: false, entry_signal: approval.id,
    });
    const evidence = await journeyCase.cookies();
    const cookie = evidence.filter(({ name }) => name.startsWith("egbe_attribution_") || name === cookieName)
      .map(({ name, value }) => `${name}=${value}`).join("; ");
    assert.doesNotMatch(decodeURIComponent(cookie), /reviewed-article|utm_|gclid|egbe-editorial|\bvid\b/);
    exported.push({ approval, cookie });

    if (approval.landingPath === calculator) {
      await journeyCase.page.locator("#agent").click();
      await journeyCase.page.locator("#dashboard").click();
    } else await journeyCase.page.getByRole("link", { name: "Sign up" }).first().click();
    assert.doesNotMatch(journeyCase.page.url(), /egbe-editorial|editorial_fixture|reviewed-article/);
    await journeyCase.context.close();
  }

  for (const [url, options] of [
    [linkFor(first), { approvals: [] }],
    [linkFor(first), { host: second.publisherHost }],
    [linkFor(first), { host: null }],
    [linkFor(first), { referrerPolicy: "no-referrer" }],
    [linkFor(first), { follow: `${site}/editorial-hop/` }],
    [linkFor(first), { follow: "https://wrapper.example/start" }],
    [linkFor({ ...first, landingPath: calculator }), {}],
    [linkFor({ ...first, id: "editorial_bad&name=should-not-be-saved" }), {}],
    [linkFor(first).replace("/#", "/?utm_source=other#"), {}],
    [linkFor(first), { approvals: [{ ...first, verifiedUntil: "2026-01-02T00:00:00Z" }] }],
  ]) {
    const unverified = await journey(url, options);
    await unverified.land();
    await unverified.accept();
    if (options.follow === `${site}/editorial-hop/`) {
      const observed = await unverified.entry();
      assert.equal(observed?.landing_path, article);
      assert.equal(observed.egbe_ref, first.publisherHost);
    }
    assert.equal((await unverified.entry())?.entry_signal, undefined);
    assert.doesNotMatch(unverified.page.url(), /egbe-editorial|should-not-be-saved/);
    await unverified.context.close();
  }

  const delayed = await journey(linkFor(first), { approvals: [{ ...first, verifiedFrom: "2040-01-01T00:00:00Z" }] });
  await delayed.land();
  await delayed.page.clock.setFixedTime(new Date("2040-01-02T00:00:00Z"));
  await delayed.accept();
  assert.equal((await delayed.entry())?.entry_signal, undefined);

  const moved = await journey(linkFor(first));
  await moved.land();
  await moved.page.evaluate(() => { location.hash = "summary"; });
  await moved.accept();
  assert.equal((await moved.entry())?.entry_signal, undefined);
  assert.ok(moved.page.url().endsWith("#summary"));

  const refused = await journey(linkFor(first));
  await refused.land();
  await refused.page.getByRole("button", { name: "Decline" }).click();
  assert.equal(await refused.entry(), null);
  await refused.page.getByRole("link", { name: "Cookie settings" }).click();
  await refused.accept();
  assert.equal((await refused.entry())?.entry_signal, undefined);

  const later = await journey(linkFor(first));
  await later.page.goto(`${site}${calculator}/`);
  await later.accept();
  await later.land();
  assert.equal((await later.entry()).landing_path, calculator);
  assert.equal((await later.entry()).entry_signal, undefined);
  await later.context.clearCookies({ name: cookieName });
  await later.land();
  assert.equal(await later.entry(), null);

  for (const path of [article, calculator]) {
    const failed = await journey(`${site}${path}/#egbe-editorial=malformed@example`, { failed: true });
    await failed.page.goto(`${site}${path}/`);
    await failed.accept();
    await failed.land();
    await failed.page.waitForFunction(() => Boolean(window.trackerArrival));
    assert.equal(await failed.page.evaluate(() => window.trackerArrival), `${site}${path}/`);
    assert.equal(await failed.entry(), null);
  }

  if (process.env.EGBE_EDITORIAL_BROWSER_FIXTURE) {
    await writeFile(process.env.EGBE_EDITORIAL_BROWSER_FIXTURE, JSON.stringify(exported));
  }
});

test("a Docs referral grant does not authorize or restore Website trackers", async (t) => {
  const context = await browser.newContext({ timezoneId: "Europe/Lisbon", serviceWorkers: "block" });
  t.after(() => context.close());
  let trackingRequests = 0;
  await context.route(/^https:\/\//, async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === "https://egbe.ai") {
      await route.fulfill({ response: await route.fetch({ url: base + url.pathname + url.search }) });
    } else if (url.origin === "https://docs.egbe.ai") {
      await route.fulfill({ contentType: "text/html", body: `<!doctype html>
        <script defer src="https://egbe.ai/consent.js" data-egbe-attribution-only></script>
        <button data-consent-settings hidden>Cookie settings</button>` });
    } else {
      if (url.hostname === "www.googletagmanager.com" || url.hostname === "analytics.hz.egbe.dev") trackingRequests++;
      await route.fulfill({ contentType: "text/javascript", body: "" });
    }
  });
  const page = await context.newPage();
  await page.goto("https://docs.egbe.ai/");
  await page.getByRole("button", { name: "Accept" }).click();
  await page.goto("https://egbe.ai/", { waitUntil: "networkidle" });
  assert.equal(trackingRequests, 0);
  const activated = page.waitForRequest("https://analytics.hz.egbe.dev/recorder.js");
  await page.getByRole("button", { name: "Accept" }).click();
  await activated;
  await page.waitForLoadState("networkidle");
  assert.equal(trackingRequests, 3);

  await page.goto("https://docs.egbe.ai/");
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await page.getByRole("button", { name: "Decline" }).click();
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await page.getByRole("button", { name: "Accept" }).click();
  await page.goto("https://egbe.ai/", { waitUntil: "networkidle" });
  assert.equal(trackingRequests, 3);
});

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
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(copied, /docs\.egbe\.ai\/start\/connect-agent\.md/);
  await dialog.getByRole("button", { name: "OpenClaw" }).click();
  await dialog.getByRole("status").filter({ hasText: /OpenClaw browser dashboard.*Egbe Dashboard connection code/ }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), copied);
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  await page.getByRole("link", { name: "No agent yet?" }).click();
  const faq = page.locator("#no-agent");
  assert.equal(await faq.evaluate((detail) => detail.open), true);
  assert.match(await faq.textContent(), /https:\/\/egbe\.dev\/mcp.*Add connector in Claude.*Start setup in Cowork/s);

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

test("the install window opens within the viewport and returns focus to the invoking control", async (t) => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", viewport: { width: 390, height: 844 } });
  await page.goto(base + "/");
  await page.waitForFunction(() => typeof window.openLinkedFaq === "function");
  await page.getByRole("dialog", { name: /We use analytics/ }).waitFor();
  const hero = page.locator("#install-open");
  const dialog = page.locator("#install-pop");
  const copy = dialog.getByRole("button", { name: "Copy message" });
  for (const [width, height] of [[390, 844], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    assert.ok(await page.evaluate(() => document.documentElement.clientWidth < window.innerWidth));
    await hero.press("Enter");
    // Measure before clicking a control, which would scroll it into view.
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    const box = await dialog.boundingBox();
    assert.ok(box.x >= 16 && Math.abs(box.x - (clientWidth - box.x - box.width)) < 1);
    assert.ok(box.y >= 16 && box.y + box.height <= height - 16);
    assert.ok(await copy.evaluate(button => button === document.activeElement));
    for (const control of [copy, dialog.locator(".send-grid")]) {
      const bounds = await control.boundingBox();
      assert.ok(bounds.y >= box.y && bounds.y + bounds.height <= box.y + box.height);
    }
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.ok(await hero.evaluate(button => button === document.activeElement));
  }

  await page.getByRole("button", { name: "Decline" }).click();
  await page.setViewportSize({ width: 320, height: 568 });
  const secondary = page.locator("[data-install-open]").last();
  await secondary.scrollIntoViewIfNeeded();
  const scrollY = await page.evaluate(() => window.scrollY);
  await secondary.click();
  assert.equal(await page.evaluate(() => window.scrollY), scrollY);
  const button = await copy.boundingBox();
  assert.ok(button.y >= 0 && button.y + button.height <= 568);
  await page.keyboard.press("Shift+Tab");
  assert.ok(await page.locator("#install-msg").evaluate(msg => msg === document.activeElement && msg.scrollHeight > msg.clientHeight));
  await dialog.getByRole("button", { name: "Close" }).click();
  assert.ok(await secondary.evaluate(link => link === document.activeElement));
  await secondary.click();
  await page.mouse.click(4, 4);
  await dialog.waitFor({ state: "hidden" });
  assert.ok(await secondary.evaluate(link => link === document.activeElement));
});

test("when clipboard access fails, the install dialog selects the full message for manual copy", async (t) => {
  const { page } = await openPage(t);
  await page.goto(base + "/");
  await page.waitForFunction(() => typeof window.openLinkedFaq === "function");
  await page.locator("#install-open").click();
  const message = await page.locator("#install-msg").textContent();
  await page.evaluate(() => { navigator.clipboard.writeText = async () => {}; });
  await page.locator("#install-copy").click();
  assert.equal(await page.locator("#install-copy").textContent(), "Copied");
  await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error("Denied"); }; });
  await page.locator("#install-copy").click();
  assert.equal(await page.locator("#install-copy").textContent(), "Copy message");
  assert.equal(await page.evaluate(() => getSelection().toString()), message);
  assert.match(await page.locator("#install-hint").textContent(), /Message selected/);
  await page.evaluate(() => {
    getSelection().removeAllRanges();
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await page.locator('[data-agent="OpenClaw"]').click();
  assert.equal(await page.evaluate(() => getSelection().toString()), message);
  assert.match(await page.locator("#install-hint").textContent(), /Message selected/);
});

test("the scan card waits for consent and scroll, returns every visit and stops once the scan is opened", async (t) => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", viewport: { width: 375, height: 812 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const card = page.getByRole("complementary", { name: "Not sure how Egbe can help?" });
  const open = async (query = "") => {
    await page.goto(base + "/" + query);
    await page.waitForFunction(() => typeof window.openLinkedFaq === "function" && typeof window.egbeDashboardUrl === "function");
  };
  const readOn = () => page.evaluate(() => document.getElementById("product").scrollIntoView({ behavior: "instant" }));
  const newVisit = () => page.evaluate(() => sessionStorage.clear());
  const followScan = async (button = "left") => {
    const [scan] = await Promise.all([page.context().waitForEvent("page"), card.getByRole("link", { name: "Get a free growth scan" }).click({ button })]);
    const url = new URL(scan.url());
    await scan.close();
    return url;
  };
  await page.context().route("https://scan.egbe.ai/**", (route) => route.fulfill({ contentType: "text/html", body: "<title>Mock scan</title>" }));

  await open("?utm_source=landing-test");
  await page.getByRole("dialog", { name: /We use analytics/ }).waitFor();
  await readOn();
  await page.waitForFunction(() => !document.getElementById("scan-card").hidden);
  assert.equal(await card.isVisible(), false, "the cookie banner comes first");
  await page.getByRole("button", { name: "Decline" }).click();
  await card.waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

  const footer = page.getByRole("navigation", { name: "Footer" });
  await footer.scrollIntoViewIfNeeded();
  await card.waitFor({ state: "hidden" });
  await readOn();
  await card.waitFor();

  const lastButton = page.getByRole("link", { name: "Book a demo" }).last();
  await lastButton.evaluate((link) => link.focus({ preventScroll: true }));
  await card.getByRole("button", { name: "Close" }).focus();
  await page.keyboard.press("Enter");
  await card.waitFor({ state: "hidden" });
  assert.equal(await lastButton.evaluate((link) => link === document.activeElement), true, "focus returns");
  await open();
  await readOn();
  await page.waitForTimeout(200);
  assert.equal(await card.isVisible(), false, "closed for this visit");

  await newVisit();
  await open("?utm_source=landing-test");
  await page.waitForTimeout(200);
  assert.equal(await card.isVisible(), false, "hidden at the top of the page");
  await readOn();
  await card.waitFor();
  const declined = await followScan();
  assert.equal(declined.searchParams.get("utm_source"), "egbe.ai", "no visit tags without consent");
  assert.equal(declined.searchParams.get("utm_campaign"), "home_scan_card");

  await newVisit();
  await open();
  await readOn();
  await page.waitForTimeout(200);
  assert.equal(await card.isVisible(), false, "the scan was opened before");

  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem("egbe_consent", JSON.stringify({ choice: "granted", at: Date.now() }));
  });
  await newVisit();
  await open("?utm_source=landing-test");
  await page.waitForFunction(() => Boolean(window.__egbeVid));
  await readOn();
  await card.waitFor();
  assert.equal((await followScan("middle")).searchParams.get("utm_source"), "landing-test");
  await card.waitFor({ state: "hidden" });
  assert.equal(await page.evaluate(() => localStorage.getItem("egbe_scan_opened")), "1");

  await page.evaluate(() => localStorage.removeItem("egbe_scan_opened"));
  await newVisit();
  await open();
  await page.getByRole("button", { name: "Install with your agent" }).click();
  await page.keyboard.press("Escape");
  await readOn();
  await page.waitForTimeout(200);
  assert.equal(await card.isVisible(), false, "the visitor chose to install");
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
  assert.equal(await page.getByRole("link", { name: "Egbe Quickstart" }).getAttribute("href"), "https://docs.egbe.ai/start/quickstart/");
  const cta = page.getByRole("link", { name: "Connect your agent to Egbe" });
  assert.equal(await cta.getAttribute("href"), "https://dashboard.egbe.ai/");
  await cta.click();
  assert.equal(page.url(), "https://dashboard.egbe.ai/");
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

  await page.goto(base + "/research/");
  await page.waitForURL(base + "/blog/market-research-for-founders/**");
  const research = new URL(page.url());
  assert.equal(research.searchParams.get("utm_source"), "linkedin");
  assert.equal(research.searchParams.get("utm_content"), "first-comment");

  await page.goto(base + "/x/");
  await page.waitForURL(base + "/?**");
  const x = new URL(page.url());
  assert.equal(x.pathname, "/");
  assert.equal(x.searchParams.get("utm_source"), "x");
  assert.equal(x.searchParams.get("utm_medium"), "social");
  assert.equal(x.searchParams.get("utm_campaign"), "profile");

  await page.goto(base + "/t/");
  await page.waitForURL(base + "/?**");
  const threads = new URL(page.url());
  assert.equal(threads.pathname, "/");
  assert.equal(threads.searchParams.get("utm_source"), "threads");
  assert.equal(threads.searchParams.get("utm_campaign"), "profile");
  assert.equal(threads.searchParams.get("utm_content"), "link_in_bio");

  await page.goto(base + "/g/");
  await page.waitForURL(base + "/?**");
  const github = new URL(page.url());
  assert.equal(github.pathname, "/");
  assert.equal(github.searchParams.get("utm_source"), "github");
  assert.equal(github.searchParams.get("utm_medium"), "oss");
  assert.equal(github.searchParams.get("utm_campaign"), "marketing-skills");
  assert.equal(github.searchParams.get("utm_content"), "homepage");

  await page.goto(base + "/i/");
  await page.waitForURL(base + "/?**");
  const instagram = new URL(page.url());
  assert.equal(instagram.pathname, "/");
  assert.equal(instagram.searchParams.get("utm_source"), "instagram");
  assert.equal(instagram.searchParams.get("utm_campaign"), "profile");
  assert.equal(instagram.searchParams.get("utm_content"), "link_in_bio");

  await page.goto(base + "/y/");
  await page.waitForURL(base + "/?**");
  const youtube = new URL(page.url());
  assert.equal(youtube.pathname, "/");
  assert.equal(youtube.searchParams.get("utm_source"), "youtube");
  assert.equal(youtube.searchParams.get("utm_medium"), "social");
  assert.equal(youtube.searchParams.get("utm_campaign"), "profile");
});

test("the planning study keeps figures and downloads readable on mobile and supports exploring drafts", async (t) => {
  const path = "/blog/one-plan-100-codex-runs/";
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", viewport: { width: 390, height: 844 } });
  await page.goto(base + "/blog/");
  const link = page.locator('a[href="' + path + '"]');
  assert.equal(await link.count(), 1);
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await link.click();
  await page.getByRole("heading", { name: "We asked Codex to improve one plan 100 times. When should we have stopped?", level: 1 }).waitFor();
  await page.getByRole("button", { name: "Decline" }).click();
  const figures = page.locator(".planning-chart");
  assert.equal(await figures.count(), 3);
  assert.equal(await page.locator(".planning-scores tbody td").count(), 60);
  assert.equal(await page.locator('.planning-scores [data-score=""]').count(), 2);
  assert.equal(await page.locator(".plan-bars li").count(), 5);
  const words = page.getByRole("slider", { name: "Draft for plan length" });
  const mentions = page.getByRole("slider", { name: "Draft for version mentions" });
  const length = figures.first().locator(".plan-plot-header strong");
  assert.equal(await length.textContent(), "24,756");
  await words.press("Home");
  assert.equal(await length.textContent(), "684");
  await words.press("End");
  assert.equal(await length.textContent(), "51,012");
  assert.equal(await figures.last().locator(".plan-plot-header strong").last().textContent(), "4.61%");
  await mentions.press("End");
  assert.deepEqual(await figures.last().locator(".plan-plot-header strong").allTextContents(), ["98", "3.66%"]);
  for (const [slider, draft] of [[words, 77], [mentions, 95]]) {
    await slider.fill(String(draft));
    assert.ok((await slider.getAttribute("aria-valuetext")).includes("Same as draft " + (draft - 1)));
  }
  await page.getByText("Did cutting words remove those references?").click();
  assert.equal(await page.locator(".plan-cuts tbody tr").count(), 4);
  await page.getByRole("button", { name: "Copy prompt" }).click();
  await page.getByText("Copied", { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await page.locator("#pilot blockquote p").innerText());
  for (const width of [320, 390, 768, 1200]) {
    await page.setViewportSize({ width, height: 844 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  }
  assert.deepEqual(errors, []);

  const { page: staticPage } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  await staticPage.goto(base + path);
  assert.equal(await staticPage.locator(".plan-plot polyline").count(), 3);
  assert.equal(await staticPage.getByRole("slider").count(), 0);
  assert.equal(await staticPage.getByRole("button", { name: "Copy prompt" }).count(), 0);
  await staticPage.locator(".blog-toc-mobile summary").click();
  await staticPage.getByRole("link", { name: "A brief for the next run" }).click();
  assert.equal(new URL(staticPage.url()).hash, "#pilot");
  for (const href of await staticPage.locator(".blog-prose a[href^='/blog-media/']").evaluateAll(a => a.map(link => link.href))) {
    assert.equal((await staticPage.request.head(href)).status(), 200, href);
  }
  const cta = staticPage.getByRole("link", { name: "Test your offer with Egbe" });
  assert.equal(await cta.getAttribute("href"), "https://dashboard.egbe.ai/");
  await cta.click();
  assert.equal(staticPage.url(), "https://dashboard.egbe.ai/");
});

const toolsPath = "/tools/";
const budgetPath = toolsPath + "google-ads-budget-calculator/";

test("budget calculator works at phone width, with keyboard, rounding, missing costs and holds", async t => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", viewport: { width: 320, height: 640 } });
  await page.goto(base + toolsPath);
  await page.locator('a[href="' + budgetPath + '"]').click();
  await page.getByRole("button", { name: "Decline" }).click();
  const read = id => page.locator("#" + id).innerText();
  await page.waitForFunction(() => document.getElementById("amount")?.textContent === "$22.72");
  await page.locator("#jump").focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement.id), "sales");
  const fields = ["buyers", "sales", "costs", "reserve", "risk", "target", "setup", "rate", "base", "limit"];
  for (const [values, cap, amount, fee, status, next] of [
    [[4,136,60,3,50,3,7,8,"media","total"], "$48.00", "$37.96", "$3.04", "Draft only", "$48.01"],
    [[6,198,90,2,55,3,8,9,"both","total"], "$48.00", "$36.03", "$3.97", "Draft only", "$48.01"],
    [[5,150,60,2,35,3,6,8,"unknown","total"], "$35.00", "Not available", "—", "Check inputs"],
    [[4,144,68,3,39,3,5,"","unknown","total"], "$39.00", "Not available", "—", "Check inputs"],
    [[5,135,55,2,27,2,3,0,"media","daily"], "$27.00", "$24.00", "$0.00", "On hold", "$27.01"],
    [[4,112,52,1,26,2,3,0,"media","unknown"], "$26.00", "$23.00", "$0.00", "On hold", "$26.01"],
    [[4,60,20,2,9.99,2,9.98,1,"media","unknown"], "$9.99", "No ad budget", "—", "On hold"],
    [[4,112,112,1,26,2,3,0,"media","total"], "$0.00", "No ad budget", "—", "On hold"],
  ]) {
    for (const [i, id] of fields.entries()) {
      const field = page.locator("#" + id);
      if (i < 8) await field.fill(String(values[i]));
      else await field.selectOption(values[i]);
    }
    assert.deepEqual(await Promise.all(["cap", "amount", "charge", "badge"].map(read)), [cap, amount, fee, status]);
    if (next) assert.ok((await read("check")).includes("total to " + next));
    const brief = await page.locator("#brief").inputValue();
    assert.match(brief, /Do not access accounts, change settings, launch or spend/);
    if (!next) assert.doesNotMatch(brief, /Ad ceiling/);
    if (values[8] === "unknown") assert.equal(brief.split("Check what the fee applies to.").length, 2);
    if (values[7] === "") assert.equal(brief.split("Fee rate missing.").length, 2);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await page.locator("#clear").click();
  assert.equal(await read("amount"), "Not available");
  await page.locator("#reset").click();
  assert.equal(await read("amount"), "$22.72");
});

test("tools only count consented events, keep inputs local and preserve the first published entry", async t => {
  for (const landing of [toolsPath, budgetPath, "/tools/unlisted/", "/tools/mismatch/", "decline"]) {
    const context = await browser.newContext({ timezoneId: "Europe/Lisbon" });
    t.after(() => context.close());
    const page = await context.newPage();
    const external = [];
    const site = "https://egbe.ai";
    await context.route(/^https:\/\//, async route => {
      const url = new URL(route.request().url());
      if (url.origin === site) {
        if (url.pathname === "/tools/unlisted/" || url.pathname === "/tools/mismatch/") {
          const resp = await route.fetch({ url: base + toolsPath });
          const html = await resp.text();
          return route.fulfill({ contentType: "text/html", body: url.pathname === "/tools/unlisted/"
            ? html.replace('rel="canonical" href="https://egbe.ai/tools/"', 'rel="canonical" href="https://egbe.ai/tools/unlisted/"')
            : html });
        }
        return route.fulfill({ response: await route.fetch({ url: base + url.pathname + url.search }) });
      }
      external.push(url.hostname + url.pathname);
      const tracker = url.hostname === "analytics.hz.egbe.dev" && url.pathname === "/script.js";
      return route.fulfill({ contentType: url.hostname === "fonts.googleapis.com" ? "text/css" : "text/javascript",
        body: tracker ? "window.events=[];window.umami={track(...args){window.events.push(args)}}" : "" });
    });
    const entry = async () => {
      const cookie = (await context.cookies(site)).find(c => c.name === "egbe_first_public_entry");
      return cookie ? JSON.parse(decodeURIComponent(cookie.value)) : null;
    };
    const decline = landing === "decline";
    await page.goto(site + (decline ? budgetPath : landing) + "?utm_source=guide", { referer: "https://chatgpt.com/" });
    await page.getByRole("button", { name: decline ? "Decline" : "Accept" }).click();
    if (landing === toolsPath) await page.locator('a[href="' + budgetPath + '"]').click();
    if (!decline) await page.waitForFunction(() => window.events?.length > 0);
    if (landing.includes("unlisted") || landing.includes("mismatch")) {
      assert.equal((await entry())?.landing_path, null);
      continue;
    }
    assert.equal((await entry())?.landing_path, decline ? undefined : landing.slice(0, -1));
    if (!decline) assert.deepEqual(await page.evaluate(() => window.events), [[]]);
    const address = page.url();
    const requests = [];
    page.on("request", r => requests.push(r.url()));
    await page.locator("#sales").fill("835.17");
    await page.locator("#sales").fill("835.18");
    await page.locator("#agent").click();
    await page.locator("#brief").waitFor();
    assert.equal(page.url(), address);
    // The attribution script adds the handoff during the click, not at render.
    // Block navigation so this never reaches a real account.
    await page.locator("#dashboard").evaluate(a => a.addEventListener("click", e => e.preventDefault()));
    await page.locator("#dashboard").click();
    const href = await page.locator("#dashboard").getAttribute("href");
    if (decline) assert.equal(href, "https://dashboard.egbe.ai/");
    else assert.equal(JSON.parse(new URL(href).searchParams.get("egbe_entry")).landing_path, landing.slice(0,-1));
    const saved = await page.evaluate(() => JSON.stringify([localStorage, sessionStorage, document.cookie, location.href, Array.from(document.links, a => a.href)]));
    assert.doesNotMatch(saved + href, /835\.1[78]|22\.72|Review this Google Ads test/);
    assert.deepEqual(requests, []);
    assert.deepEqual(await page.evaluate(() => window.events || []), decline ? [] :
      [[], ["tools_ads_start"], ["tools_ads_calculate"], ["tools_ads_brief"], ["tools_ads_dashboard"]]);
    assert.ok(!external.some(path => path.includes("recorder.js") || (decline && path.includes("analytics.hz.egbe.dev"))));
  }
});

test("budget example and method remain usable without JavaScript", async t => {
  const { page } = await openPage(t, { javaScriptEnabled: false });
  await page.goto(base + budgetPath);
  assert.ok(await page.getByText("Work it out by hand").isVisible());
  assert.ok(await page.getByText(/One more cent takes you/).isVisible());
  const source = page.locator(".method").getByRole("link", { name: /method, code and tests in Egbe Labs/ });
  assert.ok(await source.isVisible());
  assert.equal(
    await source.getAttribute("href"),
    "https://github.com/egbe-ai/egbe-labs/tree/38ace1e3f860bc3c848a08c51e39ad9116e2addb/tools/google-ads-budget-calculator"
  );
  assert.equal(await page.locator("#inputs").isVisible(), false);
});

test("blog catalog searches published articles without sending the query or loading replay", async (t) => {
  const { page, outside } = await openPage(t, { timezoneId: "Europe/Lisbon", viewport: { width: 320, height: 640 } });
  const requests = [];
  page.on("request", r => requests.push(r.url() + (r.postData() ?? "")));
  await page.goto(base + "/blog/");
  await page.getByRole("button", { name: "Decline" }).click();
  const search = page.getByRole("searchbox", { name: "Search articles" });
  const results = page.locator(".blog-card");
  const paths = () => results.evaluateAll(links => links.map(link => link.pathname));
  assert.ok(!requests.some(r => r.includes("search-index.json")));
  await search.fill("privatequery8724");
  await page.getByText("No matching articles").waitFor();
  assert.ok(!outside.some(r => r.includes("analytics.hz.egbe.dev")));
  await page.getByText("Clear search and filters").click();
  assert.ok(await search.evaluate(el => el === document.activeElement));
  await page.getByText("Cookie settings", { exact: true }).click();
  await page.getByRole("button", { name: "Accept" }).click();
  await page.waitForFunction(() => window.umami);
  await page.evaluate(() => {
    window.events = [];
    window.umami.track = (...args) => window.events.push(args);
  });
  await search.fill("privatequery8724");
  await page.waitForFunction(() => window.events.some(([name]) => name === "blog_search_empty"));
  assert.deepEqual(await page.evaluate(() => window.events), [["blog_search"], ["blog_search_empty"]]);
  assert.ok(!outside.some(r => r.includes("recorder.js")));
  assert.ok(!requests.some(r => r.includes("privatequery8724")));
  assert.equal(page.url(), base + "/blog/");

  await search.fill("GTM");
  const expected = await paths();
  assert.ok(expected.length > 0);
  for (const alias of ["Go-to-market", "Go to market"]) {
    await search.fill(alias);
    assert.deepEqual(await paths(), expected);
  }
  const tasks = [
    ["google ads", "ai-agent-google-ads"],
    ["cross promotion", "compare-cross-promotion-partners"],
    ["QR poster", "choose-a-qr-poster-location-for-an-app"],
    ["creator", "choose-a-creator-for-an-app-demo"],
    ["referral", "referral-incentive-calculator"],
    ["customer interview", "recruit-customer-interview-participants"],
    ["Polsia alternatives", "polsia-alternatives"],
    ["Claude Code", "claude-code-for-marketing"],
    ["marketing experiment", "review-an-ai-marketing-experiment"],
    ["newsletter sponsorship", "newsletter-sponsorship-calculator"],
  ];
  let matched = 0;
  for (const [query, slug] of tasks) {
    await search.fill(query);
    if ((await paths()).slice(0, 3).includes("/blog/" + slug + "/")) matched++;
  }
  assert.ok(matched >= 9, `Matched ${matched} of ${tasks.length} searches`);
  await page.getByRole("link", { name: "Market Research", exact: true }).click();
  await page.getByRole("combobox", { name: "Format" }).selectOption("Egbe Guides");
  await page.getByRole("combobox", { name: "Tag" }).selectOption("Codex");
  await page.locator(".blog-card[href='/blog/market-research-for-founders/']").waitFor();
  assert.ok((await paths()).includes("/blog/market-research-for-founders/"));
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

test("blog pagination and topics have a working HTML-only path", async (t) => {
  const { page } = await openPage(t, { javaScriptEnabled: false });
  await page.goto(base + "/blog/");
  await page.locator("a[rel=next]").click();
  assert.equal(page.url(), base + "/blog/page/2/");
  await page.locator("a[rel=prev]").click();
  assert.equal(page.url(), base + "/blog/");
  await page.getByRole("link", { name: "AI Agents & Automation", exact: true }).click();
  await page.locator(".blog-card").first().click();
  await page.locator(".blog-prose").waitFor();
});

test("article recommendations work without scripts and count only consented events", async t => {
  const path = "/blog/review-an-ai-marketing-experiment/";
  const options = { timezoneId: "Europe/Lisbon", viewport: { width: 320, height: 640 } };
  const { page: reader } = await openPage(t, { ...options, javaScriptEnabled: false });
  await reader.goto(base + path);
  await reader.locator(".blog-toc-mobile summary").click();
  assert.ok(await reader.locator(".blog-toc-mobile a").first().isVisible());
  const first = reader.locator(".reading-links a").first();
  const destination = await first.getAttribute("href");
  await first.focus();
  await reader.keyboard.press("Enter");
  await reader.waitForURL(base + destination);

  for (const choice of ["Decline", "Accept"]) {
    const { page } = await openPage(t, options);
    await page.goto(base + path);
    await page.getByRole("button", { name: choice }).click();
    if (choice === "Accept") await page.waitForFunction(() => window.umami);
    await page.evaluate(() => {
      window.events = [];
      window.umami = { track: (...args) => window.events.push(args) };
      document.addEventListener("click", event => event.preventDefault());
    });
    const next = page.locator(".reading-links a").first();
    await page.locator(".reading-links").scrollIntoViewIfNeeded();
    if (choice === "Accept") await page.waitForFunction(() => window.events.length, null, { timeout: 5000 });
    await next.click();
    await page.locator(".practice-step a").click();
    await page.locator(".blog-breadcrumbs a[href*='/topics/']").click();
    await next.click();
    assert.deepEqual(await page.evaluate(() => window.events), choice === "Decline" ? [] : [
      ["blog_read_next_view"], ["blog_read_next_open"], ["blog_article_docs"],
      ["blog_article_topic"], ["blog_read_next_open"],
    ]);
  }
});

const trialPath = toolsPath + "free-trial-payback-calculator/";

test("trial payback links the worked example to the reviewed code without JavaScript", async t => {
  const { page } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  await page.goto(base + trialPath);
  const source = page.locator(".method").getByRole("link", { name: /calculation code and eight examples/ });
  assert.ok(await source.isVisible());
  assert.equal(await source.getAttribute("href"),
    "https://github.com/egbe-ai/egbe-labs/tree/8c5274194ecf59f5a0b8610d4a20a8ac9cad7160/tools/free-trial-payback-calculator");
});

test("trial payback separates examples, first entry and consented interactions", async t => {
  const site = "https://egbe.ai";
  for (const landing of [trialPath, toolsPath, "direct", "decline"]) {
    const firstPath = landing.startsWith("/") ? landing : trialPath;
    const decline = landing === "decline";
    const context = await browser.newContext({ timezoneId: "Europe/Lisbon", viewport: { width: 320, height: 640 } });
    t.after(() => context.close());
    await context.addInitScript(() => Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async text => { window.copied = text; } },
    }));
    const external = [];
    await context.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.origin === site) {
        return route.fulfill({ response: await route.fetch({ url: base + url.pathname + url.search }) });
      }
      external.push(url.href);
      const tracker = url.href === "https://analytics.hz.egbe.dev/script.js";
      return route.fulfill({ contentType: url.hostname === "fonts.googleapis.com" ? "text/css" : "text/javascript", body: tracker
        ? "window.events=[];window.umami={track(...args){window.events.push(args)}}" : "" });
    });
    const page = await context.newPage();
    await page.goto(site + firstPath, landing === "direct" ? {} : { referer: "https://chatgpt.com/" });
    await page.getByRole("button", { name: decline ? "Decline" : "Accept" }).click();
    if (landing === toolsPath) await page.locator('a[href="' + trialPath + '"]').click();
    if (!decline) await page.waitForFunction(() => window.events?.length > 0);
    const cookie = (await context.cookies(site)).find(c => c.name === "egbe_first_public_entry");
    assert.equal(cookie && JSON.parse(decodeURIComponent(cookie.value)).landing_path, decline ? undefined : firstPath.slice(0,-1));
    await page.locator("#tool").waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const requests = [];
    page.on("request", r => requests.push(r.url()));
    const events = () => page.evaluate(() => window.events || []);
    const result = () => page.innerText("#result");
    assert.match(await result(), /Cash cost covered exactly/);
    await page.fill("#spend", "60.01");
    assert.ok((await result()).includes("$0.01 short"));
    await page.selectOption("#preset", "plans");
    assert.ok((await result()).includes("$5.00 short"));
    await page.selectOption("#preset", "partial");
    assert.ok((await result()).includes("Short by at least"));
    await page.click("#agent summary");
    await page.click("#copy");
    assert.deepEqual(await events(), decline ? [] : [[]]);
    await page.focus("#clear");
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement.id), "source");
    assert.match(await result(), /Calculation paused/);
    await page.selectOption("#source", "one");
    await page.selectOption("#unit", "USD");
    for (const [id, value] of Object.entries({
      spend:"784.19", credit:"0", total:"1", open:"0", pending:"0", unpaid:"0", unknown:"0",
      first:"2026-02-01T10:00", last:"2026-02-01T10:00", end:"2026-02-07T10:00", asof:"2026-02-07T10:00",
    })) await page.fill("#" + id, value);
    assert.deepEqual(await events(), decline ? [] : [[], ["tools_trial_start"]]);
    for (const [key, value] of Object.entries({paid:"1", gross:"800", refund:"0", costs:"15.81"})) {
      await page.fill('[data-key="' + key + '"]', value);
    }
    assert.match(await result(), /Cash cost covered exactly/);
    await page.fill("#spend", "784.20");
    assert.ok((await result()).includes("$0.01 short"));
    await page.click("#copy");
    const brief = await page.inputValue("#brief");
    assert.ok(brief.includes("$784.20") && !brief.includes("Practice"));
    assert.equal(await page.evaluate(() => window.copied), brief);
    await page.locator("#dashboard").evaluate(a => a.addEventListener("click", e => e.preventDefault()));
    await page.click("#dashboard");
    const href = await page.getAttribute("#dashboard", "href");
    if (decline || landing === "direct") assert.equal(href, "https://dashboard.egbe.ai/");
    else assert.equal(JSON.parse(new URL(href).searchParams.get("egbe_entry")).landing_path, firstPath.slice(0,-1));
    const saved = await page.evaluate(() => JSON.stringify([localStorage, sessionStorage, document.cookie, location.href, Array.from(document.links, a => a.href)]));
    assert.doesNotMatch(saved, /784\.19|784\.20|15\.81|Audit one ad group/);
    assert.deepEqual(requests, []);
    assert.deepEqual(await events(), decline ? [] :
      [[], ["tools_trial_start"], ["tools_trial_calculate"], ["tools_trial_brief"], ["tools_trial_dashboard"]]);
    assert.ok(!external.some(url => url.includes("recorder.js") || (decline && url.includes("analytics.hz.egbe.dev"))));
    await page.click("#clear");
    assert.doesNotMatch(await page.inputValue("#brief"), /784|Audit one ad group/);
  }
});
