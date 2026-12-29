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

  const solution = await journey();
  await solution.land("/solutions/?irrelevant=private#google-search-ads", "https://chatgpt.com/");
  assert.equal(await solution.entry(), null);
  await solution.page.getByRole("button", { name: "Accept" }).click();
  const solutionEntry = await solution.entry();
  assert.equal(solutionEntry.landing_path, "/solutions");
  assert.doesNotMatch(JSON.stringify(solutionEntry), /private|google-search-ads/);
  const signup = new URL((await solution.snapshot()).url);
  const handoff = JSON.parse(signup.searchParams.get("egbe_entry"));
  assert.equal(handoff.landing_path, "/solutions");
  assert.equal(handoff.egbe_ref, "chatgpt.com");

  const reddit = await journey();
  await reddit.land("/solutions/reddit-marketing/");
  await reddit.page.getByRole("button", { name: "Accept" }).click();
  assert.equal((await reddit.entry()).landing_path, "/solutions/reddit-marketing");

  // Cover one new page in each menu group, including consent and transfer to Dashboard.
  for (const id of ["free-tools", "google-search-ads", "growth-review"]) {
    const visit = await journey();
    const path = "/solutions/" + id;
    const referrer = id === "free-tools" ? "https://chatgpt.com/" : undefined;
    const tagged = id === "google-search-ads" ? "&utm_source=search-test" : "";
    await visit.land(path + "/?ignore=sensitive" + tagged + "#demo", referrer);
    assert.equal(await visit.entry(), null);
    await visit.page.getByRole("button", { name: "Accept" }).click();
    assert.equal((await visit.entry()).landing_path, path);
    const snapshot = await visit.snapshot();
    const link = new URL(snapshot.url);
    assert.ok(snapshot.cookie.includes(cookieName + "="));
    if (referrer || tagged) {
      assert.equal(JSON.parse(link.searchParams.get("egbe_entry")).landing_path, path);
    } else {
      // Direct entries stay in the shared first-entry cookie.
      assert.equal(link.searchParams.has("egbe_entry"), false);
    }
    assert.doesNotMatch(link.toString(), /sensitive|#demo/);
    await visit.context.close();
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
      await journeyCase.page.fill("#risk", "125");
      await journeyCase.page.fill("#net", "24.65");
      await journeyCase.page.fill("#target", "4");
      await journeyCase.page.click("#preview summary");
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
    if (options.follow === site + "/editorial-hop/") {
      assert.equal(await unverified.page.evaluate(() => performance.getEntriesByType("navigation")[0].redirectCount), 1);
    }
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

  // Declined: the first screen stays on version A and nothing about the test is stored.
  await page.waitForFunction(() => document.documentElement.dataset.hero === "a");
  assert.equal(await page.evaluate(() => localStorage.getItem("egbe_hero_ab")), null);
  assert.equal(await page.locator(".hero").getByRole("link", { name: /Get \$10 in credits/ }).isVisible(), false);
  await page.locator("#connect-open").click();
  await page.getByRole("menuitem", { name: /Codex/ }).click();
  await page.locator("#connect-hint").filter({ hasText: "Message copied. Paste it into your AI agent." }).waitFor();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /docs\.egbe\.ai\/start\/connect-agent\.md/);
  assert.equal(await page.locator("#connect-list").isVisible(), false);
  await page.locator("#connect-open").click();
  await page.getByRole("menuitem", { name: /OpenClaw/ }).click();
  await page.locator("#connect-hint").filter({ hasText: "Message copied. For chat-only OpenClaw, get a connection code in Egbe Dashboard." }).waitFor();
  // Any other agent gets the same message; an AI app gets the connector address; the guides stay a link.
  const message = await page.evaluate(() => navigator.clipboard.readText());
  await page.locator("#connect-open").click();
  await page.getByRole("menuitem", { name: /Any other AI app/ }).click();
  await page.locator("#connect-hint").filter({ hasText: "Link copied. Add it as a connector in your AI app." }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "https://egbe.dev/mcp");
  await page.locator("#connect-open").click();
  assert.equal(await page.getByRole("menuitem", { name: "All setup guides" }).getAttribute("href"), "https://docs.egbe.ai/start/connect-agent/");
  const claude = new URL(await page.getByRole("menuitem", { name: "Claude Open", exact: true }).getAttribute("href"));
  assert.equal(claude.origin + claude.pathname, "https://claude.ai/customize/connectors");
  assert.deepEqual([...claude.searchParams], [["modal", "add-custom-connector"], ["connectorName", "Egbe"], ["connectorUrl", "https://egbe.dev/mcp"]]);
  await page.getByRole("menuitem", { name: /Any other AI agent/ }).click();
  await page.locator("#connect-hint").filter({ hasText: "Message copied. Paste it into your AI agent." }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), message);

  // The closing section offers both ways to start, whatever the version, with its own list.
  const closing = page.locator(".closing");
  assert.equal(await closing.getByRole("link", { name: /Get \$10 in credits/ }).isVisible(), true);
  await closing.getByRole("button", { name: "Connect your agent" }).click();
  assert.equal(await page.locator("#connect-list").isVisible(), false);
  await closing.getByRole("menuitem", { name: /Claude Code/ }).click();
  await closing.locator(".connect-hint").filter({ hasText: "Message copied. Paste it into your AI agent." }).waitFor();
  assert.ok(await closing.locator(".connect-open").evaluate(button => button === document.activeElement));
  assert.equal(await page.locator("#connect-hint").textContent(), "Message copied. Paste it into your AI agent.");
  // Chosen from the keyboard, a row hands focus back to the button; tabbing past the list closes it.
  await page.locator("#connect-open").press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab"); // past "Claude", which opens claude.ai in a new tab
  assert.ok(await page.locator('#connect-list [data-agent="Claude Code"]').evaluate(row => row === document.activeElement));
  await page.keyboard.press("Enter");
  await page.locator("#connect-list").waitFor({ state: "hidden" });
  assert.ok(await page.locator("#connect-open").evaluate(button => button === document.activeElement));
  await page.locator("#connect-open").press("Enter");
  await page.getByRole("link", { name: "No agent yet?" }).first().focus();
  await page.locator("#connect-list").waitFor({ state: "hidden" });

  // The answer on connecting an agent opens the same list in a window.
  await page.locator("#faq details", { hasText: "How do I connect my agent?" }).evaluate((item) => { item.open = true; });
  const install = page.getByRole("link", { name: "Connect your agent", exact: true });
  await install.click();
  const dialog = page.getByRole("dialog", { name: "Connect your agent" });
  await page.evaluate(() => navigator.clipboard.writeText(""));
  await dialog.getByRole("menuitem", { name: /Claude Code/ }).click();
  await dialog.getByRole("status").filter({ hasText: "Message copied. Paste it into your AI agent." }).waitFor();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(copied, /docs\.egbe\.ai\/start\/connect-agent\.md/);
  await dialog.getByRole("menuitem", { name: /OpenClaw/ }).click();
  await dialog.getByRole("status").filter({ hasText: /chat-only OpenClaw.*connection code in Egbe Dashboard/ }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), copied);
  await dialog.getByRole("menuitem", { name: /Any other AI app/ }).click();
  await dialog.getByRole("status").filter({ hasText: "Link copied. Add it as a connector in your AI app." }).waitFor();
  assert.equal(await page.locator("#install-msg").isVisible(), false);
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  await page.getByRole("link", { name: "No agent yet?" }).first().click();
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
  // Consent given mid-visit: a version is kept for the next visit, this one stays as it was shown.
  assert.match(await page.evaluate(() => localStorage.getItem("egbe_hero_ab")), /^[ab]$/);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.dataset.hero, document.documentElement.dataset.heroTest]), ["a", undefined]);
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
  await page.locator("#faq details", { hasText: "How do I connect my agent?" }).evaluate((item) => { item.open = true; });
  const hero = page.locator("[data-install-open]").last();
  const dialog = page.locator("#install-pop");
  const copy = dialog.getByRole("menuitem").first();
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
    for (const control of [copy, dialog.locator(".agent-guides")]) {
      const bounds = await control.boundingBox();
      assert.ok(bounds.y >= box.y && bounds.y + bounds.height <= box.y + box.height);
    }
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.ok(await hero.evaluate(button => button === document.activeElement));
  }

  await page.getByRole("button", { name: "Decline" }).click();
  await page.setViewportSize({ width: 320, height: 568 });
  await page.evaluate(() => scrollTo(0, 0));
  const secondary = page.locator("[data-install-open]").last();
  await secondary.scrollIntoViewIfNeeded();
  const scrollY = await page.evaluate(() => window.scrollY);
  await secondary.click();
  assert.equal(await page.evaluate(() => window.scrollY), scrollY);
  const button = await copy.boundingBox();
  assert.ok(button.y >= 0 && button.y + button.height <= 568);
  assert.ok(await copy.evaluate(row => row === document.activeElement));
  await dialog.locator(".agent-guides").scrollIntoViewIfNeeded();
  const last = await dialog.locator(".agent-guides").boundingBox();
  assert.ok(last.y >= 0 && last.y + last.height <= 568);
  await dialog.getByRole("button", { name: "Close" }).click();
  assert.ok(await secondary.evaluate(link => link === document.activeElement));
  await secondary.click();
  await page.mouse.click(4, 4);
  await dialog.waitFor({ state: "hidden" });
  assert.ok(await secondary.evaluate(link => link === document.activeElement));
});

test("the first screen shows its buttons at once to visitors outside the first-screen test", async (t) => {
  // Without the fallback timer, and with /consent.js held back, only the page's own inline script can decide.
  const hold = (page, blockConsent) => Promise.all([
    page.addInitScript(() => {
      const later = window.setTimeout;
      window.setTimeout = (run, ...rest) => String(run).includes("pending") ? 0 : later(run, ...rest);
    }),
    blockConsent ? page.route(/\/consent\.js/, route => route.abort()) : null,
  ]);
  const decision = (choice, storage) => page => page.addInitScript(([choice, storage]) => {
    window[storage].setItem("egbe_consent", JSON.stringify({ choice, at: Date.now() - 1000 }));
  }, [choice, storage]);
  const cases = [
    ["Europe/Berlin", null, "a"], // the consent region, no answer yet
    ["Europe/Berlin", decision("denied", "localStorage"), "a"],
    ["America/New_York", decision("denied", "sessionStorage"), "a"], // a decline counts in any time zone
    ["America/New_York", null, "pending"], // will be in the test: waits for its version
    ["Europe/Berlin", decision("granted", "localStorage"), "pending"],
  ];
  for (const [timezoneId, prepare, expected] of cases) {
    const { page } = await openPage(t, { timezoneId });
    await hold(page, true);
    if (prepare) await prepare(page);
    await page.goto(base + "/", { waitUntil: "domcontentloaded" });
    assert.equal(await page.evaluate(() => document.documentElement.dataset.hero), expected, timezoneId);
    assert.equal(await page.locator("#connect-open").isVisible(), expected === "a");
    assert.equal(await page.evaluate(() => document.documentElement.dataset.heroTest), undefined);
    assert.equal(await page.evaluate(() => localStorage.getItem("egbe_hero_ab")), null);
  }
  // /consent.js ends the wait in the cases the page cannot settle alone: here a decline that only it knows about.
  const { page } = await openPage(t, { timezoneId: "America/New_York" });
  await hold(page, false);
  await page.context().addCookies([{ name: "egbe_attribution_refusal", value: "denied." + (Date.now() - 1000), url: base }]);
  await page.goto(base + "/");
  assert.equal(await page.evaluate(() => document.documentElement.dataset.hero), "pending");
  await page.waitForFunction(() => document.documentElement.dataset.hero === "a");
  assert.equal(await page.evaluate(() => localStorage.getItem("egbe_hero_ab")), null);
});

test("without scripts both sections offer the sign-up button in place of the agent list", async (t) => {
  const { page } = await openPage(t, { javaScriptEnabled: false });
  await page.goto(base + "/");
  for (const section of [".hero", ".closing"]) {
    assert.equal(await page.locator(section).getByRole("link", { name: /Get \$10 in credits/ }).isVisible(), true);
    assert.equal(await page.locator(section + " .connect").isVisible(), false);
  }
});

test("when clipboard access fails, the install dialog selects the full message for manual copy", async (t) => {
  const { page } = await openPage(t);
  await page.goto(base + "/");
  await page.waitForFunction(() => typeof window.openLinkedFaq === "function");
  await page.locator("#faq details", { hasText: "How do I connect my agent?" }).evaluate((item) => { item.open = true; });
  await page.locator("[data-install-open]").last().click();
  const message = await page.locator("#install-msg").textContent();
  await page.evaluate(() => { navigator.clipboard.writeText = async () => {}; });
  await page.locator('#install-pop [data-agent="Codex"]').click();
  await page.locator("#install-hint").filter({ hasText: "Message copied." }).waitFor();
  assert.equal(await page.locator("#install-msg").isVisible(), false);
  await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error("Denied"); }; });
  await page.locator('#install-pop [data-agent="Codex"]').click();
  await page.locator("#install-msg").waitFor();
  assert.equal(await page.evaluate(() => getSelection().toString()), message);
  assert.match(await page.locator("#install-hint").textContent(), /Message selected/);
  await page.evaluate(() => {
    getSelection().removeAllRanges();
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await page.locator('#install-pop [data-agent="OpenClaw"]').click();
  assert.equal(await page.evaluate(() => getSelection().toString()), message);
  assert.match(await page.locator("#install-hint").textContent(), /Message selected/);

  // The first-screen list has no message to select, so it falls back to the install window.
  await page.keyboard.press("Escape");
  await page.evaluate(() => getSelection().removeAllRanges());
  await page.locator("#connect-open").click();
  await page.getByRole("menuitem", { name: /Gemini CLI/ }).click();
  await page.locator("#install-pop").waitFor();
  assert.equal(await page.evaluate(() => getSelection().toString()), message);
  assert.match(await page.locator("#install-hint").textContent(), /Message selected/);
  assert.equal(await page.locator("#connect-hint").textContent(), "");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.activeElement === document.getElementById("connect-open"));
  await page.locator("#connect-open").click();
  await page.getByRole("menuitem", { name: /Any other AI app/ }).click();
  await page.locator("#connect-hint").filter({ hasText: "https://egbe.dev/mcp Add this link as a connector in your AI app." }).waitFor();
});

test("the shown first-screen version reaches Dashboard as a cookie only for views that count", async (t) => {
  const day = 24 * 60 * 60;
  async function visitor(timezoneId, random) {
    const context = await browser.newContext({ timezoneId });
    t.after(() => context.close());
    await context.route(/^https:\/\//, async (route) => {
      const url = new URL(route.request().url());
      if (url.origin === "https://egbe.ai") return route.fulfill({ response: await route.fetch({ url: base + url.pathname + url.search }) });
      const body = url.hostname === "analytics.hz.egbe.dev" && url.pathname === "/script.js" ? "window.umami={track:function(){},identify:function(){}}" : "";
      return route.fulfill({ contentType: "text/javascript", body });
    });
    const page = await context.newPage();
    await page.addInitScript((value) => { Math.random = () => value; }, random);
    const cookie = async () => (await context.cookies("https://dashboard.egbe.ai/")).find(({ name }) => name === "egbe_hero_ab");
    return { page, cookie };
  }

  // Where consent is assumed, the first view already counts: Dashboard sees the version for 180 days.
  const assumed = await visitor("America/New_York", 0.9);
  await assumed.page.goto("https://egbe.ai/");
  await assumed.page.waitForFunction(() => document.documentElement.dataset.heroTest === "on");
  const shared = await assumed.cookie();
  assert.deepEqual([shared.value, shared.domain, shared.path, shared.sameSite, shared.secure, shared.httpOnly], ["b", ".egbe.ai", "/", "Lax", true, false]);
  assert.ok(Math.abs(shared.expires - Date.now() / 1000 - 180 * day) < 60);

  // A visitor who answers the banner after seeing the default screen is not in the test in this visit.
  const asked = await visitor("Europe/Berlin", 0.9);
  await asked.page.goto("https://egbe.ai/");
  await asked.page.getByRole("button", { name: "Accept" }).click();
  await asked.page.waitForFunction(() => localStorage.getItem("egbe_hero_ab") === "b");
  assert.equal(await asked.page.evaluate(() => document.documentElement.dataset.heroTest), undefined);
  assert.equal(await asked.cookie(), undefined);
  // The next view shows the stored version and shares it, for no longer than the consent choice lasts.
  const grantedAt = Date.now() - 170 * day * 1000;
  await asked.page.evaluate((at) => {
    for (const storage of [localStorage, sessionStorage]) {
      if (storage.getItem("egbe_consent")) storage.setItem("egbe_consent", JSON.stringify({ choice: "granted", at }));
    }
  }, grantedAt);
  await asked.page.context().addCookies([{ name: "egbe_attribution_consent", value: "granted." + grantedAt, domain: ".egbe.ai", path: "/", secure: true, sameSite: "Lax" }]);
  await asked.page.reload();
  await asked.page.waitForFunction(() => document.cookie.includes("egbe_hero_ab=b"));
  const left = (await asked.cookie()).expires - Date.now() / 1000;
  assert.ok(left > 9 * day && left < 10 * day + 60, String(left));
  // Withdrawing consent removes it.
  await asked.page.getByRole("link", { name: "Cookie settings" }).click();
  await Promise.all([asked.page.waitForEvent("load"), asked.page.getByRole("button", { name: "Decline" }).click()]);
  assert.equal(await asked.cookie(), undefined);
  assert.equal(await asked.page.evaluate(() => localStorage.getItem("egbe_hero_ab")), null);
});

test("the first-screen test keeps one version per browser and reports it only where trackers run", async (t) => {
  for (const [random, version] of [[0.9, "b"], [0.1, "a"]]) {
    const { page } = await openPage(t, { timezoneId: "America/New_York" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.addInitScript((value) => { Math.random = () => value; }, random);
    await page.goto(base + "/");
    await page.waitForFunction((expected) => document.documentElement.dataset.hero === expected && document.documentElement.dataset.heroTest === "on", version);
    assert.equal(await page.evaluate(() => localStorage.getItem("egbe_hero_ab")), version);
    assert.ok(!(await page.evaluate(() => document.cookie)).includes("egbe_hero_ab")); // the cookie is for egbe.ai only
    const credits = page.locator(".hero").getByRole("link", { name: /Get \$10 in credits/ });
    assert.equal(await page.locator(".closing").getByRole("link", { name: /Get \$10 in credits/ }).isVisible(), true);
    assert.equal(await credits.isVisible(), version === "b");
    assert.equal(await page.locator(".hero").getByText("Free to start, pay as you go").isVisible(), true);
    if (version === "b") assert.equal(new URL(await credits.getAttribute("href")).hostname, "dashboard.egbe.ai");

    await page.waitForFunction(() => window.umami);
    await page.evaluate(() => { window.events = []; window.umami.track = (...args) => window.events.push(args); });
    await page.waitForFunction(() => window.events.length > 0);
    assert.deepEqual(await page.evaluate(() => window.events), [["hero_ab_exposure", { variant: version }]]);
    for (const control of ["#connect-open", ".hero-free a >> nth=0", ".hero-free a >> nth=1", "#connect-list [data-agent] >> nth=0", ".closing a >> nth=0", ".closing a >> nth=1"]) {
      assert.equal(await page.locator(control).getAttribute("data-umami-event-variant"), version);
    }

    // A return visit shows the same version at once, with nothing hidden in between.
    await page.reload({ waitUntil: "domcontentloaded" });
    assert.equal(await page.evaluate(() => document.documentElement.dataset.hero), version);
    const menu = page.locator("#connect-list");
    await page.waitForFunction(() => typeof window.openLinkedFaq === "function");
    await page.locator("#connect-open").click();
    await menu.waitFor();
    await page.keyboard.press("Escape");
    await menu.waitFor({ state: "hidden" });
    assert.ok(await page.locator("#connect-open").evaluate((button) => button === document.activeElement));
    await page.locator("#connect-open").click();
    await page.locator("h1").click();
    await menu.waitFor({ state: "hidden" });
    assert.deepEqual(errors, []);
  }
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
  await page.locator("#connect-open").click();
  await page.keyboard.press("Escape");
  await readOn();
  await page.waitForTimeout(200);
  assert.equal(await card.isVisible(), false, "the visitor chose to install");
  assert.deepEqual(errors, []);
});

test("blog hub and full article can be read and navigated on mobile without JS", async (t) => {
  const { page } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  await page.goto(base + "/");
  await page.locator(".egbe-toggle summary").click();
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
  await page.locator('main a[href="' + budgetPath + '"]').click();
  await page.getByRole("button", { name: "Decline" }).click();
  const read = id => page.locator("#" + id).innerText();
  await page.locator("#tool").waitFor();
  assert.equal(await page.locator("#entry input:visible").count(), 3);
  const entry = await page.locator("#entry").boundingBox();
  assert.ok((await page.locator("#result").boundingBox()).y >= entry.y + entry.height);
  await page.fill("#risk", "125");
  await page.locator("#risk").press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "net");
  await page.fill("#net", "24.65");
  await page.fill("#target", "4");
  await page.locator("#target").press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "result");
  assert.equal(await read("answer"), "$98.60");
  await page.fill("#target", "6");
  assert.equal(await read("answer"), "$125.00");
  await page.fill("#net", "");
  assert.equal(await page.inputValue("#task"), "");
  assert.ok(await page.isHidden("#handoff"));
  await page.locator("#advanced > summary").press("Enter");
  await page.click("#sample");
  assert.equal(await read("amount"), "$22.72");
  await page.click("#sample");
  await page.locator("#clear").press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "sales");
  const fields = ["buyers", "sales", "costs", "reserve", "fullRisk", "fullTarget", "setup", "rate", "base", "control"];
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
    if (next) {
      assert.match(brief, /Do not access accounts, claim to verify a cap, change settings, launch or spend/);
      assert.ok(brief.includes("Ad ceiling " + amount));
    } else {
      assert.equal(brief, "");
      assert.ok(await page.isHidden("#agent"));
    }
    const errors = await read("errors");
    if (values[8] === "unknown") assert.equal(errors.split("Check what the fee applies to.").length, 2);
    if (values[7] === "") assert.equal(errors.split("Fee rate missing.").length, 2);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await page.locator("#clear").click();
  assert.equal(await read("amount"), "Not available");
  await page.click("#sample");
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
    if (landing === toolsPath) await page.locator('main a[href="' + budgetPath + '"]').click();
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
    await page.click("#demo");
    await page.fill("#risk", "835.17");
    assert.ok(await page.isHidden("#handoff"));
    assert.deepEqual(await page.evaluate(() => window.events || []), decline ? [] : [[]]);
    await page.click("#demo");
    assert.equal(await page.inputValue("#risk"), "");
    await page.fill("#risk", "835.18");
    await page.fill("#net", "24.65");
    assert.deepEqual(await page.evaluate(() => window.events || []), decline ? [] : [[], ["tools_ads_start"]]);
    await page.fill("#target", "4");
    await page.click("#preview summary");
    assert.match(await page.inputValue("#task"), /98\.60/);
    assert.equal(page.url(), address);
    // The attribution script adds the handoff during the click, not at render.
    // Block navigation so this never reaches a real account.
    await page.locator("#dashboard").evaluate(a => a.addEventListener("click", e => e.preventDefault()));
    await page.locator("#dashboard").click();
    const href = await page.locator("#dashboard").getAttribute("href");
    if (decline) assert.equal(href, "https://dashboard.egbe.ai/");
    else assert.equal(JSON.parse(new URL(href).searchParams.get("egbe_entry")).landing_path, landing.slice(0,-1));
    const saved = await page.evaluate(() => JSON.stringify([localStorage, sessionStorage, document.cookie, location.href, Array.from(document.links, a => a.href)]));
    assert.doesNotMatch(saved + href, /835\.1[78]|24\.65|98\.60|22\.72|Review this Google Ads test/);
    assert.deepEqual(requests, []);
    assert.deepEqual(await page.evaluate(() => window.events || []), decline ? [] :
      [[], ["tools_ads_start"], ["tools_ads_calculate"], ["tools_ads_brief"], ["tools_ads_dashboard"]]);
    assert.ok(!external.some(path => path.includes("recorder.js") || (decline && path.includes("analytics.hz.egbe.dev"))));
  }
});

test("budget method links to both modes and 29 examples without JavaScript", async t => {
  const { page } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  await page.goto(base + budgetPath);
  await page.getByText("How to check by hand", { exact: true }).press("Enter");
  assert.ok(await page.getByText(/entire test could cost at most/).isVisible());
  assert.ok(await page.getByText(/One more cent takes you/).isVisible());
  const source = page.locator(".method").getByRole("link", {
    name: "Code for both modes and 29 examples in Egbe Labs (v2)", exact: true,
  });
  assert.ok(await source.isVisible());
  assert.equal(
    await source.getAttribute("href"),
    "https://github.com/egbe-ai/egbe-labs/tree/97222df071814bb965a819aa12d847d566c633f7/tools/google-ads-budget-calculator"
  );
  assert.equal(await page.locator("#tool").isVisible(), false);
});

test("blog cards stack covers above full-width titles and use right-hand thumbnails on phones", async (t) => {
  const { page } = await openPage(t, { javaScriptEnabled: false });
  await page.goto(base + "/blog/");
  for (const [width, columns] of [[1440, 3], [768, 2], [390, 1], [320, 1]]) {
    await page.setViewportSize({ width, height: 900 });
    const cards = await page.locator(".blog-card").evaluateAll(links => links.map(link => {
      const box = el => el.getBoundingClientRect().toJSON();
      return { card: box(link), cover: box(link.querySelector("img")), copy: box(link.querySelector("h2").parentElement) };
    }));
    assert.ok(cards.length >= columns);
    assert.equal(cards.filter(({ card }) => card.top === cards[0].card.top).length, columns);
    for (const { card, cover, copy } of cards) {
      if (columns === 1) {
        assert.ok(copy.right <= cover.left && copy.top < cover.bottom, "thumbnail beside text at " + width);
        assert.ok(copy.width > card.width * .65, "readable mobile text at " + width);
      } else {
        assert.ok(cover.bottom <= copy.top, "cover above text at " + width);
        assert.ok(copy.width > card.width * .8 && cover.width > card.width * .85, "full card width at " + width);
      }
    }
  }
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

test("trial payback links to both calculation modes and 20 examples without JavaScript", async t => {
  const { page } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  await page.goto(base + trialPath);
  await page.locator(".method summary").press("Enter");
  assert.match(await page.innerText(".method"), /80% with \$40 still to go/);
  const source = page.locator(".method").getByRole("link", {
    name: "Code for both modes and 20 examples on GitHub (v3)", exact: true,
  });
  assert.ok(await source.isVisible());
  assert.equal(await source.getAttribute("href"),
    "https://github.com/egbe-ai/egbe-labs/tree/e554265e1e3971de2c695fd852798f1bf4c75ed3/tools/free-trial-payback-calculator");
});

test("trial payback separates examples, first entry and consented interactions", async t => {
  const site = "https://egbe.ai";
  for (const [landing, quick] of [
    [trialPath, true], [toolsPath, true], ["direct", true], ["decline", true],
    [trialPath, false], [toolsPath, false], ["direct", false], ["decline", false],
  ]) {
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
    assert.equal(await page.locator("#entry input:visible").count(), 3);
    const entry = await page.locator("#entry").boundingBox();
    const answer = await page.locator("#result").boundingBox();
    assert.ok(answer.y >= entry.y + entry.height, "Stack the answer below the inputs on mobile");
    await page.locator("#demo").press("Enter");
    assert.equal(await page.innerText("#answer"), "$40.00 short");
    await page.fill("#spend", "160.01");
    assert.equal(await page.innerText("#answer"), "$0.01 short");
    assert.equal(await page.innerText("#percent"), "99.9% covered");
    assert.ok(await page.isHidden("#handoff"));
    await page.click("#demo");
    assert.equal(await page.inputValue("#spend"), "");
    assert.deepEqual(await events(), decline ? [] : [[]]);
    if (quick) {
      await page.fill("#spend", "137.50");
      await page.fill("#paid", "5");
      assert.deepEqual(await events(), decline ? [] : [[], ["tools_trial_start"]]);
      assert.ok(await page.isHidden("#handoff"));
      await page.fill("#net", "21.50");
      assert.equal(await page.innerText("#answer"), "$30.00 short");
      assert.equal(await page.innerText("#percent"), "78.1% covered");
      await page.click("#quickCopy");
      assert.match(await page.evaluate(() => window.copied), /\$30.00 short/);
      await page.locator("#dashboard").evaluate(a => a.addEventListener("click", e => e.preventDefault()));
      await page.click("#dashboard");
      const href = await page.getAttribute("#dashboard", "href");
      if (decline || landing === "direct") assert.equal(href, "https://dashboard.egbe.ai/");
      else assert.equal(JSON.parse(new URL(href).searchParams.get("egbe_entry")).landing_path, firstPath.slice(0,-1));
      const stored = await page.evaluate(() => JSON.stringify([localStorage, sessionStorage, document.cookie, location.href]));
      assert.doesNotMatch(stored, /137\.50|21\.50|30\.00|Identify the ad group/);
      await page.click("#reset");
      assert.equal(await page.inputValue("#task"), "");
      assert.deepEqual(requests, []);
      assert.deepEqual(await events(), decline ? [] :
        [[], ["tools_trial_start"], ["tools_trial_calculate"], ["tools_trial_brief"], ["tools_trial_dashboard"]]);
      assert.ok(!external.some(url => url.includes("recorder.js") || (decline && url.includes("analytics.hz.egbe.dev"))));
      continue;
    }
    await page.click("#advanced > summary");
    const result = () => page.innerText("#fullResult");
    await page.selectOption("#preset", "base");
    assert.match(await result(), /Cash cost covered exactly/);
    await page.fill("#fullSpend", "60.01");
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
      fullSpend:"784.19", credit:"0", total:"1", open:"0", pending:"0", unpaid:"0", unknown:"0",
      first:"2026-02-01T10:00", last:"2026-02-01T10:00", end:"2026-02-07T10:00", asof:"2026-02-07T10:00",
    })) await page.fill("#" + id, value);
    assert.deepEqual(await events(), decline ? [] : [[], ["tools_trial_start"]]);
    for (const [key, value] of Object.entries({paid:"1", gross:"800", refund:"0", costs:"15.81"})) {
      await page.fill('[data-key="' + key + '"]', value);
    }
    assert.match(await result(), /Cash cost covered exactly/);
    await page.fill("#fullSpend", "784.20");
    assert.ok((await result()).includes("$0.01 short"));
    await page.click("#copy");
    const brief = await page.inputValue("#brief");
    assert.ok(brief.includes("$784.20") && !brief.includes("Practice"));
    assert.equal(await page.evaluate(() => window.copied), brief);
    await page.locator("#dashboardDetail").evaluate(a => a.addEventListener("click", e => e.preventDefault()));
    await page.click("#dashboardDetail");
    const href = await page.getAttribute("#dashboardDetail", "href");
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

test("the short Solutions menu and the filtered catalog lead to all 21 pages", async (t) => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
  await page.goto(base + "/");
  await page.getByRole("button", { name: "Decline" }).click();
  const header = page.locator("header#nav");
  const trigger = header.locator(".egbe-solutions summary");
  await trigger.press("Enter");
  await header.getByRole("link", { name: /Reddit Marketing/ }).focus();
  await page.keyboard.press("Escape");
  assert.equal(await header.locator("details[open]").count(), 0);
  assert.ok(await trigger.evaluate(node => node === document.activeElement));
  await trigger.click();
  assert.equal(await header.locator('.egbe-group a[href^="/solutions/"]').count(), 12);
  assert.equal(await header.getByRole("link", { name: "Free tools" }).getAttribute("href"), "/tools/");
  await header.getByRole("link", { name: "All 21 solutions" }).click();
  assert.equal(page.url(), base + "/solutions/");
  await trigger.click();
  await header.getByRole("link", { name: /Google Search Ads/ }).click();
  assert.equal(page.url(), base + "/solutions/google-search-ads/");
  assert.equal(await page.getByRole("dialog").count(), 0);
  await page.locator("footer").getByRole("link", { name: "Solutions" }).click();
  await page.getByRole("button", { name: "Grow organically" }).click();
  assert.equal(page.url(), base + "/solutions/");
  assert.deepEqual(await page.locator("main :is(details, a)[id]:visible").evaluateAll(nodes => nodes.map(n => n.id)),
    ["reddit-marketing","free-tools","tiktok-reels","youtube-videos","x-threads","seo-content"]);
  await page.evaluate(() => { location.hash = "competitor-ads"; });
  await page.locator("#competitor-ads:focus").waitFor();
  assert.equal(await page.locator("main :is(details, a)[id]:visible").count(), 21);
  assert.equal(await header.locator("details[open]").count(), 0);
  await trigger.click();
  await page.locator("main").click({ position: { x: 1, y: 1 } });
  assert.equal(await header.locator("details[open]").count(), 0);
});

async function openSolutions(page) {
  const menu = page.locator(".egbe-toggle summary");
  if (await menu.isVisible()) await menu.click();
  await page.locator(".egbe-solutions summary").click();
}

test("the footer keeps direct solution links and keyboard controls across screen sizes", async t => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
  page.setDefaultTimeout(4500);
  await page.goto(base + "/");
  await page.getByRole("button", { name: "Decline" }).click();
  const footer = page.getByRole("contentinfo");
  const groups = footer.getByRole("button");
  const links = footer.locator('a[href^="/solutions/"]:not([href="/solutions/"]):visible');
  for (const [width, path] of [[1440, "/pricing/"], [1024, "/blog/"], [720, "/tools/"], [390, "/terms/"], [320, "/solutions/"]]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(base + path);
    await footer.scrollIntoViewIfNeeded();
    assert.equal(await footer.count(), 1);
    if (width < 720) {
      await groups.first().waitFor();
      assert.equal(await groups.count(), 6);
      assert.equal(await links.count(), 0);
      for (const button of await groups.all()) {
        await button.press("Enter");
        assert.equal(await button.getAttribute("aria-expanded"), "true");
      }
    } else {
      assert.equal(await groups.count(), 0);
    }
    assert.equal(await links.count(), 21);
    assert.ok(await footer.evaluate(el => el.scrollWidth <= el.clientWidth));
  }
  await page.setViewportSize({ width: 1280, height: 850 });
  await groups.first().waitFor({ state: "hidden" });
  assert.equal(await links.count(), 21);
  await footer.getByRole("link", { name: "LinkedIn Ads", exact: true }).click();
  assert.equal(page.url(), base + "/solutions/linkedin-ads/");
  await page.setViewportSize({ width: 390, height: 844 });
  await footer.getByRole("button", { name: "Resources" }).click();
  await footer.getByRole("link", { name: "Google Ads calculator" }).click();
  assert.equal(page.url(), base + budgetPath);
});

test("footer destinations stay usable on mobile without client scripts", async t => {
  const { page } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 320, height: 740 } });
  page.setDefaultTimeout(4000);
  for (const path of ["/", "/blog/", "/privacy/"]) {
    await page.goto(base + path);
    const footer = page.getByRole("contentinfo");
    assert.equal(await footer.getByRole("button").count(), 0);
    assert.equal(await footer.locator('a[href^="/solutions/"]:visible').count(), 22);
    assert.ok(await footer.evaluate(el => el.scrollWidth <= el.clientWidth));
    await footer.getByRole("link", { name: "Google Search Ads", exact: true }).click();
    assert.equal(page.url(), base + "/solutions/google-search-ads/");
  }
});

test("standalone footer settings only open on request and do not load trackers", async t => {
  const { page, outside } = await openPage(t, { timezoneId: "Europe/Lisbon" });
  page.setDefaultTimeout(4000);
  for (const path of ["/terms/", "/privacy/", "/logos/"]) {
    await page.goto(base + path);
    const settings = page.getByRole("contentinfo").getByRole("link", { name: "Cookie settings" });
    await settings.waitFor();
    assert.equal(await page.locator("#egbe-consent").count(), 0);
    await settings.click();
    await page.getByRole("button", { name: "Decline" }).click();
    assert.ok(await settings.evaluate(link => link === document.activeElement));
    assert.equal(page.url(), base + path);
  }
  assert.ok(!outside.some(url => /analytics\.hz\.egbe\.dev|googletagmanager|google-analytics/.test(url)));
});

test("the landing sections in the header are visible below the sticky header, with or without the mobile menu", async t => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
  page.setDefaultTimeout(4000);
  await page.goto(base + "/?source=test");
  await page.getByRole("button", { name: "Decline" }).click();
  const header = page.locator("#nav");
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 844 });
    for (const id of ["how", "pricing"]) {
      if (width === 390) await header.locator(".egbe-toggle summary").click();
      const link = header.locator('a[href="#' + id + '"]');
      await link.click();
      await page.waitForFunction(id => document.querySelector('#nav [aria-current="location"]')?.hash === "#" + id, id);
      assert.equal(page.url(), base + "/?source=test#" + id);
      const target = await page.locator("#" + id).boundingBox();
      const bar = await header.boundingBox();
      assert.equal(bar.y, 0);
      assert.ok(target.y >= bar.height && target.y < bar.height + 40, id);
      assert.equal(await header.locator("details[open]").count(), 0);
    }
    await header.getByRole("link", { name: "Egbe — home" }).click();
    await page.waitForFunction(() => window.scrollY < 2);
  }
});

test("mobile navigation reopens in place after jumping to a landing section", async t => {
  const { page } = await openPage(t, {
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    timezoneId: "Europe/Lisbon", reducedMotion: "reduce",
  });
  page.setDefaultTimeout(4000);
  await page.goto(base + "/");
  await page.getByRole("button", { name: "Decline" }).tap();
  const header = page.locator("#nav");
  const panel = header.locator("#egbe-links");
  const button = await header.locator(".egbe-toggle summary").boundingBox();
  // Tap the same screen coordinates each time. Locator actions can scroll a displaced header back into view.
  const toggle = () => page.touchscreen.tap(button.x + button.width / 2, button.y + button.height / 2);
  await toggle();
  await panel.locator('a[href="#pricing"]').tap();
  await page.waitForFunction(() => location.hash === "#pricing" && scrollY > innerHeight);
  const position = await page.evaluate(() => scrollY);
  await toggle();
  const bar = await header.boundingBox();
  assert.equal(bar.y, 0);
  assert.ok(Math.abs((await panel.boundingBox()).y - bar.height) <= 1);
  assert.equal(await page.evaluate(() => scrollY), position);
  await toggle();
  await panel.waitFor({ state: "hidden" });
  assert.equal(await page.evaluate(() => scrollY), position);
});

test("mobile navigation closes on Escape, tap outside and resize, with access to full pricing and home sections", async t => {
  const { page } = await openPage(t, { viewport: { width: 390, height: 844 }, timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
  page.setDefaultTimeout(4000);
  await page.goto(base + "/terms/");
  const header = page.locator("#nav");
  const button = header.locator(".egbe-toggle summary");
  const solution = header.locator(".egbe-solutions summary");
  await button.press("Enter");
  await solution.press("Enter");
  await header.getByRole("link", { name: /Reddit Marketing/ }).focus();
  await page.keyboard.press("Escape");
  assert.ok(await solution.evaluate(el => el === document.activeElement));
  await page.keyboard.press("Escape");
  assert.ok(await button.evaluate(el => el === document.activeElement));
  await button.click();
  await page.mouse.click(15, 750);
  assert.ok(!await solution.isVisible());
  await openSolutions(page);
  await page.setViewportSize({ width: 1280, height: 820 });
  await page.waitForSelector("#nav details[open]", { state: "detached" });
  await header.getByRole("link", { name: "Pricing" }).click();
  assert.equal(page.url(), base + "/pricing/");
  assert.ok(await header.getByRole("link", { name: "Pricing" }).evaluate(el => el.getAttribute("aria-current") === "page"));
  await page.getByRole("button", { name: "Decline" }).click();
  await page.setViewportSize({ width: 375, height: 800 });
  await button.click();
  await header.getByRole("link", { name: "How it works", exact: true }).click();
  await page.waitForURL(base + "/#how");
  await page.waitForFunction(() => document.getElementById("how").getBoundingClientRect().top < 120);
  assert.ok((await page.locator("#how").boundingBox()).y >= (await header.boundingBox()).height);
});

test("Solutions stays usable alongside consent choices at small and wide viewports", async (t) => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  for (const [width, height] of [[1440, 900], [768, 720], [667, 375], [568, 320], [390, 844], [320, 568]]) {
    await page.setViewportSize({ width, height });
    await page.goto(base + "/solutions/");
    await page.locator("#egbe-consent").waitFor();
    await openSolutions(page);
    const panel = await page.locator(width < 1000 ? "#egbe-links" : ".egbe-panel").boundingBox();
    const banner = await page.locator("#egbe-consent").boundingBox();
    if (width < 1000) {
      assert.equal(panel.x, 0);
      assert.equal(panel.width, await page.evaluate(() => document.documentElement.clientWidth));
    }
    assert.ok(panel.y + panel.height <= banner.y, `banner overlap at ${width}px`);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow at ${width}px`);
  }
  await page.locator("header").getByRole("link", { name: /Channel Research/ }).click();
  await page.getByRole("button", { name: "Decline" }).click();
  assert.equal(page.url(), base + "/solutions/channel-research/");
});

const adChecks = {
  "google-search-ads": {
    skill: "google",
    plan: /keyword_economics.*after I approve research costs/,
    launch: /conversion setup in Google Ads.*under review/,
    monitor: /attributed signups or purchases/,
    optimize: /Google direct.*Compare cost per result/,
  },
  "meta-ads": {
    skill: "meta",
    plan: /two Meta ads for one audience/,
    launch: /wallet hold at build time.*ads, ad sets and campaign/,
    monitor: /per-ad spend.*tracking identifies the ad/,
    optimize: /preserve the image.*existing ad.*Do not recreate the campaign/,
  },
  "reddit-ads": {
    skill: "reddit",
    plan: /community eligibility and reach as unverified/,
    launch: /rejected communities.*selected groups and ads/,
    monitor: /Never infer subreddit results from group totals/,
    optimize: /Do not change the ad group budget in place or create a replacement/,
  },
  "openai-ads": {
    skill: "openai",
    plan: /private chats/,
    launch: /Let me choose.*manual Ads Manager instructions only and stop.*egbe\.app.*average daily USD budget.*ask before increasing it/,
    monitor: /review a supplied export only.*Never infer prompt/,
    optimize: /suggested edits only.*headline or context hint update.*Do not create one/,
  },
  "linkedin-ads": {
    skill: "linkedin",
    plan: /website traffic test.*manual CPC/,
    launch: /minimums.*drafts only.*group, selected campaign and selected creatives/,
    monitor: /qualified totals by campaign.*without personal data/,
    optimize: /manual CPC bid change.*Keep format, objective, daily budget, dates and status unchanged/,
  },
};

function solutionTaskCount(path) {
  const id = path.split("/").at(-2);
  if (id === "pricing-research") return 1;
  return id === "reddit-marketing" || Object.hasOwn(adChecks, id) ? 4 : 3;
}

test("See how it works shows the task, result and prompt together on mobile", async t => {
  const { page } = await openPage(t, {
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    timezoneId: "Europe/Lisbon", reducedMotion: "reduce",
  });
  await page.goto(base + "/solutions/");
  const paths = await page.locator('main a[href^="/solutions/"]').evaluateAll(links => links.map(a => a.pathname));
  assert.equal(paths.length, 21);
  for (const path of paths) {
    await page.goto(base + path);
    await page.getByRole("button", { name: "Decline" }).waitFor();
    await page.getByRole("link", { name: "See how it works" }).tap();
    await page.waitForURL(base + path + "#capabilities");
    // Measure before focusing or clicking anything that might scroll the page.
    const visible = await page.evaluate(() => {
      const task = document.querySelector("#capabilities input:checked + label");
      const panel = task.nextElementSibling;
      const top = document.querySelector("#nav").getBoundingClientRect().bottom;
      const bottom = document.querySelector("#egbe-consent").getBoundingClientRect().top;
      return [task, panel.querySelector("div > p"), panel.querySelector("button")].every(el => {
        const box = el.getBoundingClientRect();
        return box.top >= top && box.bottom <= Math.min(innerHeight, bottom) &&
          el.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
      });
    });
    assert.ok(visible, path);
  }
});

test("Solutions examples stay with their task and outside the prompt", async t => {
  const { page } = await openPage(t, {
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    timezoneId: "Europe/Lisbon", reducedMotion: "reduce",
  });
  for (const [slug, id, summary, detail] of [
    ["google-search-ads", "plan", /QueueNote/, /\$2 per click/],
    ["competitor-ads", "route", /14 days free on Pro only/, /card requirement is unknown/],
    ["competitor-monitoring", "changes", /5 seats on Dec 21/, /requires annual billing/],
  ]) {
    await page.goto(base + "/solutions/" + slug + "/");
    await page.getByRole("button", { name: "Decline" }).waitFor();
    await page.getByRole("link", { name: "See how it works" }).tap();
    await page.waitForURL(/#capabilities$/);
    await page.locator('label[for="flow-' + id + '"]').tap();
    const panel = page.locator("#steps-" + id);
    const sample = panel.locator("small").filter({ hasText: summary });
    const notes = panel.getByRole("complementary", { name: "Example details" });
    assert.match(await sample.innerText(), /^Example/);
    assert.match(await notes.innerText(), detail);
    const button = panel.getByRole("button", { name: /Get prompt for/ });
    const box = await button.boundingBox();
    assert.ok((await sample.boundingBox()).y < box.y);
    assert.ok(box.y + box.height <= (await page.locator("#egbe-consent").boundingBox()).y, slug);
    assert.ok((await notes.boundingBox()).y >= box.y + box.height);
    await button.tap();
    const dialog = page.getByRole("dialog");
    const prompt = await dialog.locator("textarea").inputValue();
    assert.doesNotMatch(prompt, summary);
    assert.doesNotMatch(prompt, detail);
    await page.keyboard.press("Escape");
    await page.locator("#flow-" + id).press("ArrowRight");
    assert.equal(await page.locator('#capabilities aside:visible').count(), 0);
  }
});

test("the mobile Solutions menu and tasks work without JavaScript", async (t) => {
  const { page } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(5000);
  await page.goto(base + "/tools/");
  await openSolutions(page);
  await page.locator("header").getByRole("link", { name: /Google Search Ads/ }).click();
  assert.equal(page.url(), base + "/solutions/google-search-ads/");
  await page.getByRole("link", { name: "See how it works" }).click();
  assert.equal(new URL(page.url()).hash, "#capabilities");
  const menu = page.locator(".egbe-toggle summary");
  await menu.click();
  assert.equal((await page.locator("#nav").boundingBox()).y, 0);
  await menu.click();
  const tasks = page.locator("#capabilities").getByRole("radio");
  assert.equal(await tasks.count(), 4);
  await tasks.first().focus();
  await page.keyboard.press("ArrowRight");
  assert.ok(await tasks.nth(1).isChecked());
  await page.locator("#steps-launch noscript summary").click();
  assert.match(await page.locator("#steps-launch noscript p").innerText(), /egbe-os-google-ads/);
  assert.equal(await page.locator("main button:visible").count(), 0);
  await page.getByText("How much should I set aside for the test?").click();
  await page.getByRole("link", { name: /Calculate a test budget/ }).click();
  assert.equal(page.url(), base + "/tools/google-ads-budget-calculator/");
});

test("All 21 solutions fit a narrow screen without JavaScript, even with full prompts", async t => {
  const { page } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  await page.goto(base + "/solutions/");
  const paths = await page.locator('main a[href^="/solutions/"]').evaluateAll(links => links.map(a => a.pathname));
  assert.equal(paths.length, 21);
  for (const path of paths) {
    await page.goto(base + path);
    page.setDefaultTimeout(4500);
    const labels = page.locator("#capabilities fieldset > label");
    assert.equal(await labels.count(), solutionTaskCount(path), path);
    for (const label of await labels.all()) {
      await label.click();
      const task = page.locator("#capabilities noscript summary:visible");
      assert.equal(await task.count(), 1, path);
      await task.click();
      const body = page.locator("#capabilities noscript details[open] p:visible");
      assert.match(await body.innerText(), /connect-agent\.md/, path);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path);
      await task.click();
    }
  }
});

test("solution events distinguish keyboard selection, clipboard outcomes and prompt signup", async t => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon" });
  await page.goto(base + "/solutions/google-search-ads/");
  await page.getByRole("button", { name: "Accept" }).click();
  await page.waitForFunction(() => window.umami);
  await page.evaluate(() => {
    window.events = [];
    window.umami.track = (...args) => window.events.push(args);
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: () => new Promise((resolve, reject) => { window.write = { resolve, reject }; }),
    } });
  });
  const events = () => page.evaluate(() => window.events);
  const expected = action => ["sol_google-search-ads_launch_" + action];
  await page.locator('#capabilities label[for="flow-plan"]').click();
  assert.deepEqual(await events(), []);
  await page.locator("#flow-plan").press("ArrowRight");
  await page.locator("#steps-launch button").first().press("Enter");
  const dialog = page.getByRole("dialog");
  const copy = dialog.getByRole("button", { name: "Copy prompt" });
  await dialog.getByLabel("Product website (optional)").fill("example.com/private?token=omitme");
  await copy.click();
  assert.deepEqual(await events(), [expected("select"), expected("open")]);
  await page.evaluate(() => window.write.reject());
  await dialog.getByText(/Text selected/).waitFor();
  assert.ok(await dialog.locator("textarea").evaluate(el => el.selectionEnd === el.value.length));
  await copy.click();
  await page.evaluate(() => window.write.resolve());
  await dialog.getByText(/Copied\. Paste/).waitFor();
  const signup = dialog.getByRole("link", { name: "Sign up free" });
  assert.equal(new URL(await signup.getAttribute("href")).origin, "https://dashboard.egbe.ai");
  await signup.evaluate(link => link.addEventListener("click", e => e.preventDefault()));
  await signup.press("Enter");
  assert.deepEqual(await events(), ["select", "open", "failed", "copied", "signup"].map(expected));

  // A pending write must not send its result after consent is withdrawn.
  await copy.click();
  await page.evaluate(() => {
    window.egbeWebsiteTrackingAllowed = () => false;
    window.write.reject();
  });
  await dialog.getByText(/Text selected/).waitFor();
  assert.equal((await events()).length, 5);
});

test("Reddit uses fixed flow names and respects refusal even with a tracker present", async t => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon" });
  await page.goto(base + "/solutions/reddit-marketing/");
  await page.getByRole("button", { name: "Decline" }).click();
  const install = () => page.evaluate(() => {
    window.events = [];
    window.umami = { track: (...args) => window.events.push(args) };
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => {} } });
  });
  await install();
  const input = page.locator("#reddit-url");
  const useForm = async () => {
    await input.fill("example.com/private?token=omitme");
    await input.press("Enter");
    await page.getByRole("button", { name: "Copy prompt" }).click();
    await page.getByText(/Copied\. Paste/).waitFor();
    await page.keyboard.press("Escape");
  };
  await useForm();
  assert.deepEqual(await page.evaluate(() => window.events), []);
  await page.getByRole("link", { name: "Cookie settings" }).click();
  await page.getByRole("button", { name: "Accept" }).click();
  await page.waitForFunction(() => window.umami?.identify);
  await install();
  await input.fill("file:///private");
  await input.press("Enter");
  await page.getByText(/Enter a website like/).waitFor();
  await useForm();
  await page.locator('label[for="flow-reply"]').click();
  await page.locator("#steps-reply button").first().click();
  assert.deepEqual(await page.evaluate(() => window.events), [
    ["sol_reddit-marketing_site_select"], ["sol_reddit-marketing_site_open"],
    ["sol_reddit-marketing_site_copied"], ["sol_reddit-marketing_reply_select"],
    ["sol_reddit-marketing_reply_open"],
  ]);
});

test("Every new solution has distinct workflows, private optional input and direct signup on mobile", async t => {
  const { page, outside } = await openPage(t, { viewport: { width: 390, height: 844 }, timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
  await page.goto(base + "/solutions/");
  await page.getByRole("button", { name: "Decline" }).click();
  const pages = await page.locator('main a[href^="/solutions/"]').evaluateAll(links => links.map(a => a.pathname));
  assert.equal(pages.length, 21);
  for (const path of pages.filter(p => !p.endsWith("/reddit-marketing/"))) {
    await page.goto(base + path);
    const main = page.locator("main");
    const section = main.locator("#capabilities");
    const goals = section.locator("fieldset > label");
    const dialog = page.getByRole("dialog", { name: "Your agent prompt" });
    const taskCount = solutionTaskCount(path);
    assert.equal(await goals.count(), taskCount, path);
    const signups = main.getByRole("link", { name: "Sign up free" });
    assert.equal(await signups.count(), 3, path);
    for (const link of await signups.all()) assert.equal(new URL(await link.getAttribute("href")).origin, "https://dashboard.egbe.ai");
    const outputs = new Set();
    const prompts = new Set();
    for (const [index, row] of (await goals.all()).entries()) {
      await row.click();
      const label = await row.innerText();
      const radio = section.getByRole("radio", { name: label, exact: true });
      assert.ok(await radio.isChecked(), path);
      const panel = section.locator("#" + await radio.getAttribute("aria-controls"));
      assert.ok(await panel.isVisible(), path);
      assert.equal(await section.getByRole("listitem").count(), 3, path);
      assert.equal(await panel.getByRole("list").getByRole("link").count(), 0, path);
      const methods = panel.locator("li > span[data-method]");
      assert.equal(await methods.count(), 3, path);
      for (const method of await methods.all()) {
        assert.ok(await method.isVisible());
        assert.ok(await method.evaluate(el => el.tabIndex === -1 && getComputedStyle(el).cursor !== "pointer"));
        assert.doesNotMatch(await method.textContent(), /↗/);
      }
      outputs.add(await panel.locator("div > p:visible").last().innerText());
      const btn = panel.getByRole("button", { name: "Get prompt for " + label });
      await btn.click();
      const message = dialog.locator("textarea");
      const prompt = await message.inputValue();
      assert.match(prompt, /connect-agent\.md/);
      assert.match(prompt, /Ask before spending money/);
      assert.doesNotMatch(prompt, /example\.com|omitme/);
      assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth));
      prompts.add(prompt);
      if (index === 0) {
        const field = dialog.getByRole("textbox", { name: /Product website/ });
        const copy = dialog.getByRole("button", { name: "Copy prompt" });
        assert.ok(await copy.isEnabled());
        await field.fill("https://user:pw@example.com");
        assert.ok(await copy.isDisabled());
        await field.fill("example.com/offer?token=omitme#unrelated");
        assert.match(await message.inputValue(), /https:\/\/example\.com\/offer/);
        await dialog.getByRole("checkbox").uncheck();
        await copy.click();
        await dialog.getByText(/Copied\. Paste/).waitFor();
        const copied = await page.evaluate(() => navigator.clipboard.readText());
        assert.equal(copied, await message.inputValue());
        assert.doesNotMatch(copied, /connect-agent\.md|omitme|unrelated/);
      }
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    }
    assert.equal(outputs.size, taskCount);
    assert.equal(prompts.size, taskCount);
    for (const width of [320, 768, 1024, 1440, 390]) {
      await page.setViewportSize({ width, height: 844 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path + width);
    }
    assert.equal(page.url(), base + path);
  }
  assert.ok(!outside.some(request => /^(docs|dashboard)\.egbe\.ai|example\.com/.test(request)));
});

for (const [channel, checks] of Object.entries(adChecks)) {
  test(channel + " separates launch approval, scheduled checks and permitted changes", async t => {
    const { page, outside } = await openPage(t, { timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
    page.setDefaultTimeout(5000);
    await page.goto(base + "/solutions/" + channel + "/#capabilities");
    await page.getByRole("button", { name: "Decline" }).click();
    const section = page.locator("#capabilities");
    for (const id of ["plan", "launch", "monitor", "optimize"]) {
      await section.locator('label[for="flow-' + id + '"]').click();
      const panel = section.locator("#steps-" + id);
      await panel.getByRole("button", { name: /Get prompt for/ }).click();
      const dialog = page.getByRole("dialog");
      const prompt = await dialog.locator("textarea").inputValue();
      assert.match(prompt, new RegExp("egbe-os-" + checks.skill + "-ads"));
      assert.match(prompt, checks[id], channel + " " + id);
      assert.match(prompt, /Wait for approval before reserving funds/);
      if (id === "launch") {
        assert.match(prompt, /separate launch approval/i);
        assert.match(prompt, /Approval to build does not authorize launch/);
        assert.doesNotMatch(prompt, /Do not launch|Never enable delivery|or launch campaigns/);
      } else {
        assert.match(prompt, /Do not launch or resume campaigns/);
      }
      if (id === "monitor") {
        assert.match(prompt, /egbe-os-product-routines \(paid-acquisition-test\)/);
        assert.match(prompt, /one-time report/);
        assert.match(prompt, /explicitly authorized stop rule/);
      }
      if (id === "optimize") {
        assert.match(prompt, /rollback condition/);
        assert.match(prompt, /authorized schedule/);
      }
      await dialog.getByRole("button", { name: "Close", exact: true }).click();
    }
    assert.ok(!outside.some(r => /^(?:egbe\.dev|dashboard\.egbe\.ai)\//.test(r)));
  });
}

test("the Reddit Marketing menu leads to three useful examples with verifiable sources", async (t) => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  await page.goto(base + "/");
  await page.getByRole("button", { name: "Decline" }).click();
  await openSolutions(page);
  await page.locator("header").getByRole("link", { name: /Reddit Marketing/ }).click();
  assert.equal(page.url(), base + "/solutions/reddit-marketing/");
  for (const width of [1440, 960, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "overflow at " + width);
  }
  await page.getByRole("link", { name: "See how it works" }).click();
  assert.ok(!await page.locator("#example-output").isVisible());
  await page.getByText("See real Reddit threads and our draft responses").click();
  const goals = page.getByRole("group", { name: "Choose a Reddit goal" });
  const result = page.locator("#example-output").getByRole("article");
  assert.equal(await goals.getByRole("button").count(), 3);
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const [goal, community, post, draft, source] of [
      [/Join relevant conversations/, "r/SaaS", "1rws0qj", /tracking unpaid invoices/, "https://www.reddit.com/r/SaaS/comments/1slno92/new_rule_against_selfpromo/"],
      [/Create original posts/, "r/OpenaiCodex", "1x4r18s", /In draft 89/, "/blog/how-to-review-ai-plan-changes/#learner"],
      [/Find potential customers/, "r/ClaudeAI", "1veptlq", /fresh chat/, "https://www.reddit.com/r/ClaudeAI/about/"],
    ]) {
      const row = goals.getByRole("button", { name: goal });
      await row.click();
      await result.getByText(draft).waitFor();
      assert.equal(await result.count(), 1);
      assert.equal(await row.getAttribute("aria-pressed"), "true");
      const link = result.getByRole("link", { name: "Open original thread on " + community });
      assert.ok((await link.getAttribute("href")).startsWith("https://www.reddit.com/" + community + "/comments/" + post + "/"));
      assert.ok(await result.locator('a[href="' + source + '"]').isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (width === 320) {
        await page.waitForFunction(() => {
          const box = document.getElementById("example-output").getBoundingClientRect();
          return box.top >= 60 && box.bottom <= innerHeight;
        });
      }
    }
  }
  await page.getByRole("link", { name: "Start with your site" }).click();
  await page.waitForSelector("#reddit-url:focus");
});

test("Reddit signup links open Dashboard directly and carry only consented attribution", async t => {
  const path = "/solutions/reddit-marketing/";
  for (const [placement, consent] of [["hero", true], ["capabilities", false], ["closing", null], ["prompt", true]]) {
    const { page, outside } = await openPage(t, {
      timezoneId: "Europe/Lisbon", reducedMotion: "reduce",
      javaScriptEnabled: consent !== null, viewport: { width: 390, height: 844 },
    });
    page.setDefaultTimeout(5000);
    await page.goto(base + path + "?utm_source=reddit-test");
    if (consent !== null) await page.getByRole("button", { name: consent ? "Accept" : "Decline" }).click();
    const main = page.getByRole("main");
    const signup = main.getByRole("link", { name: "Sign up free" });
    assert.equal(await signup.count(), 3);
    if (placement === "prompt") {
      await page.locator("#reddit-url").fill("private-product.example/page");
      await page.getByRole("button", { name: "Build my prompt" }).click();
    }
    const link = main.locator('[data-umami-event="solutions_reddit_' + placement + '_sign_up"]:visible');
    await link.click();
    await page.waitForURL("https://dashboard.egbe.ai/**");
    const destination = new URL(page.url());
    assert.equal(destination.pathname, "/");
    assert.ok(!destination.href.includes("private-product"));
    if (consent) {
      assert.equal(destination.searchParams.get("utm_source"), "reddit-test");
      assert.ok(destination.searchParams.has("vid"));
    } else {
      assert.equal(destination.search, "");
    }
    assert.equal(outside.filter(r => r.startsWith("dashboard.egbe.ai/")).length, 1);
    assert.ok(!outside.some(r => r.startsWith("docs.egbe.ai/")));
  }
});

test("Reddit prompts handle both input types locally and keep the visitor on the page", async (t) => {
  const { page, outside } = await openPage(t, { timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
  const url = base + "/solutions/reddit-marketing/";
  const sent = [];
  page.on("request", r => sent.push(r.url() + (r.postData() || "")));
  await page.goto(url);
  await page.getByRole("button", { name: "Accept" }).click();
  const input = page.locator("#reddit-url");
  const dialog = page.getByRole("dialog", { name: "Your Reddit prompt" });
  for (const value of ["", "file:///local", "reddit.com/r/saas/", "https://u:pw@test.co", "some words"]) {
    await input.fill(value);
    await input.press("Enter");
    await page.getByText(/Enter a website like/).waitFor();
    assert.equal(await dialog.count(), 0);
  }
  for (const [value, expected, width] of [
    ["myprivateexample.com/product?token=excluded#excluded", "https://myprivateexample.com/product", 1280],
    ["https://old.reddit.com/r/SaaS/comments/1rws0qj/example/?share=excluded", "https://www.reddit.com/comments/1rws0qj/", 390],
    ["redd.it/1veptlq", "https://www.reddit.com/comments/1veptlq/", 320],
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await input.fill(value);
    await page.getByRole("button", { name: "Build my prompt" }).click();
    await dialog.waitFor();
    const setup = dialog.getByRole("checkbox");
    await setup.check();
    assert.match(await dialog.getByRole("textbox").inputValue(), /connect-agent\.md/);
    await setup.uncheck();
    await dialog.getByRole("button", { name: "Copy prompt" }).click();
    await dialog.getByText(/Copied\. Paste/).waitFor();
    const task = await page.evaluate(() => navigator.clipboard.readText());
    assert.ok(task.includes(expected));
    assert.match(task, /egbe-os-reddit-organic.*Ask before spending money.*Don’t publish anything/);
    assert.match(task, /potential customer[\s\S]*concrete tip[\s\S]*original post[\s\S]*Return fewer results/);
    assert.doesNotMatch(task, /excluded|connect-agent\.md/);
    assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth));
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(page.url(), url);
  }
  assert.ok(!outside.some(r => r.includes("recorder.js") || /^(docs|dashboard)\.egbe\.ai/.test(r)));
  assert.ok(!sent.some(r => /myprivateexample|excluded|1rws0qj|1veptlq/.test(r)));
});

test("Reddit capabilities work by keyboard and touch, including without JavaScript", async t => {
  for (const javaScriptEnabled of [true, false]) {
    const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", javaScriptEnabled, hasTouch: true });
    page.setDefaultTimeout(5000);
    await page.goto(base + "/solutions/reddit-marketing/#capabilities");
    if (javaScriptEnabled) await page.getByRole("button", { name: "Decline" }).click();
    const section = page.locator("#capabilities");
    const workflows = section.getByRole("radio");
    assert.equal(await workflows.count(), 4);
    assert.ok(await workflows.first().isChecked());
    await workflows.first().focus();
    const height = await section.evaluate(el => el.offsetHeight);
    for (const [label, source, output] of [
      ["Draft a reply", "read", /A reply you can edit/],
      ["Write a post", "redditPlan", /A title, a draft/],
      ["Review results", "analytics", /One thing to repeat/],
      ["Find threads", "search", /A shortlist of questions/],
    ]) {
      await page.keyboard.press("ArrowRight");
      assert.ok(await section.getByRole("radio", { name: label }).isChecked());
      assert.equal(await section.getByRole("listitem").count(), 3);
      assert.equal(await section.getByRole("list").getByRole("link").count(), 0);
      assert.ok(await section.getByRole("link", { name: "Sign up free" }).isVisible());
      assert.ok(await section.locator('span[data-method="' + source + '"]:visible').count() > 0);
      assert.ok(await section.getByText(output).isVisible());
      assert.equal(await section.evaluate(el => el.offsetHeight), height);
    }
    await page.setViewportSize({ width: 320, height: 844 });
    await section.locator('label[for="flow-measure"]').tap();
    assert.ok(await section.getByText(/One thing to repeat/).isVisible());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
});

test("each Reddit workflow opens its own prompt with a centered close button", async t => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(5000);
  await page.goto(base + "/solutions/reddit-marketing/");
  await page.getByRole("button", { name: "Decline" }).click();
  const workflows = page.locator('#capabilities label[for^="flow-"]');
  assert.equal(await workflows.count(), 4);
  const dialog = page.getByRole("dialog", { name: "Your Reddit prompt" });
  for (const [index, task] of [/Show only recent questions/, /draft reply/, /original post/, /aggregate visits and signups/].entries()) {
    await workflows.nth(index).click();
    await page.getByRole("button", { name: /Get prompt for/ }).click();
    assert.match(await dialog.getByRole("textbox").inputValue(), task);
    const close = dialog.getByRole("button", { name: "Close", exact: true });
    const button = await close.boundingBox();
    const icon = await close.locator("svg").boundingBox();
    assert.equal(icon.x + icon.width / 2, button.x + button.width / 2);
    assert.equal(icon.y + icon.height / 2, button.y + button.height / 2);
    await close.click();
    await dialog.waitFor({ state: "hidden" });
  }
});

test("Reddit Marketing and its starter task are available without JavaScript", async (t) => {
  const { page } = await openPage(t, { javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(5000);
  await page.goto(base + "/blog/");
  await openSolutions(page);
  await page.locator("header").getByRole("link", { name: /Reddit Marketing/ }).click();
  await page.locator("#starter").filter({ hasText: /Use Egbe’s Reddit playbook/ }).waitFor();
  assert.ok(!await page.locator("#reddit-url").isVisible());
  await page.getByText("See real Reddit threads and our draft responses").click();
  const examples = page.locator("#example-output").getByRole("article");
  assert.equal(await examples.count(), 3);
  const links = examples.getByRole("link", { name: /Open original thread on/ });
  assert.equal(await links.count(), 3);
  for (const link of await links.all()) {
    assert.ok(await link.isVisible());
    assert.match(await link.getAttribute("href"), /^https:\/\/www\.reddit\.com\/r\/.+\/comments\//);
  }
  const prompts = page.getByText("Read prompt", { exact: true });
  assert.equal(await prompts.count(), 4);
  await prompts.first().click();
  await page.locator("#steps-find noscript p").filter({ hasText: /Ask for my website or a thread/ }).waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByText("Will my agent post on Reddit?").click();
  await page.getByText(/You post from your own account/).waitFor();
});

test("Pricing Research compares the same usage and keeps the example out of the buyer’s prompt", async t => {
  const { page } = await openPage(t, { timezoneId: "Europe/Lisbon", reducedMotion: "reduce" });
  await page.goto(base + "/solutions/");
  await page.getByRole("button", { name: "Accept" }).click();
  await page.getByRole("button", { name: "Choose your next channel" }).click();
  assert.equal(await page.locator("header #pricing-research, header a[href='/solutions/pricing-research/']").count(), 0);
  await page.locator("main #pricing-research").press("Enter");
  await page.waitForURL(base + "/solutions/pricing-research/");
  await page.waitForFunction(() => window.umami);
  const rows = page.locator("main tbody tr");
  assert.deepEqual(await rows.evaluateAll(items => items.map(row => Array.from(row.cells, cell => cell.textContent))), [
    ["5 in one month", "$45", "$49"], ["6 in one month", "$54", "$49"], ["6, then 0 over two months", "$54", "$98"],
  ]);
  assert.equal(await page.locator("main a[href^='https://siteory.co/']").count(), 3);
  await page.evaluate(() => {
    window.events = [];
    window.umami.track = (...args) => window.events.push(args);
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async () => { throw Error("blocked"); } } });
  });
  await page.locator("#flow-compare").press("Space");
  await page.getByRole("button", { name: "Get prompt for Compare two plans" }).press("Enter");
  const dialog = page.getByRole("dialog");
  const prompt = await dialog.locator("textarea").inputValue();
  assert.doesNotMatch(prompt, /Siteory|\$49|\$98/);
  assert.match(prompt, /explicit approval.*If I decline/);
  await dialog.getByRole("button", { name: "Copy prompt" }).click();
  await dialog.getByText(/Text selected/).waitFor();
  assert.deepEqual(await page.evaluate(() => window.events),
    [["sol_pricing-research_compare_open"], ["sol_pricing-research_compare_failed"]]);
});
