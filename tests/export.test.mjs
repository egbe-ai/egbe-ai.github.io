import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const site = "https://egbe.ai";
const articlePath = "/blog/bring-your-own-ai-agent/";
const get = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

function structuredData(document) {
  return [...document.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .flatMap(([, value]) => { const data = JSON.parse(value); return data["@graph"] ?? data; });
}

test("original routes, promo redirect, public verification and assets survive export", async () => {
  for (const path of [
    "CNAME", ".nojekyll", ".well-known/glama.json", ".well-known/mcp-registry-auth",
    "attribution.js", "consent.js", "iia/index.html", "career/index.html",
    "career/ai-engineer/index.html", "pricing/index.html", "privacy/index.html", "research/index.html", "terms/index.html", "g/index.html", "i/index.html", "t/index.html", "x/index.html", "y/index.html", "logos/index.html",
  ]) {
    assert.equal(await get(`out/${path}`), await get(path), path);
  }
  assert.equal(await get("out/404.html"), await get("404.html"));
  assert.match(await get("out/404.html"), /name="robots" content="noindex"/);
  assert.match(await get("out/404.html"), /var prefix = "\/p\/"/);
});

test("landing stays HTML-first and only consent-eligible tracker tags are emitted", async () => {
  const home = await get("out/index.html");
  assert.match(home, /<h1>.*Give your AI agent the tools.*to find customers on autopilot\.<\/span><\/h1>/);
  assert.match(home, /<link rel="canonical" href="https:\/\/egbe\.ai\/"\/>/);
  for (const label of ["Primary", "Footer"]) {
    const nav = home.match(new RegExp(`<nav[^>]*aria-label="${label}"[^>]*>([\\s\\S]*?)<\\/nav>`))?.[1];
    assert.match(nav ?? "", /href="\/blog\/"[^>]*>Blog<\/a>/, label);
  }
  assert.match(home, /data-umami-event="hero_install_with_agent"/);
  assert.match(home, /href="https:\/\/calendly\.com\/azamat-khalilov-egbe\/30min"/);
  assert.equal((home.match(/<script\b[^>]*type="text\/plain"[^>]*data-consent/g) ?? []).length, 6);
  assert.equal(structuredData(home).find((data) => data["@type"] === "Organization").name, "Egbe");
});

test("blog pages are discoverable and their structured data matches the article", async () => {
  const [hub, post, sitemap, robots] = await Promise.all([
    get("out/blog/index.html"),
    get(`out${articlePath}index.html`),
    get("out/sitemap.xml"),
    get("out/robots.txt"),
  ]);
  assert.match(hub, /<h1>Egbe Blog/);
  assert.ok(hub.includes(`href="${articlePath}"`));
  for (const page of [hub, post]) assert.match(page, /href="https:\/\/scan\.egbe\.ai\/[^"]*"[^>]*>Free growth scan<\/a>/);
  assert.ok(post.includes(`rel="canonical" href="${site}${articlePath}"`));
  assert.ok(post.includes('property="og:type" content="article"'));
  assert.ok(post.includes("Don’t publish anything, contact anyone, or spend money."));
  assert.ok(post.includes('href="https://docs.egbe.ai/start/connect-agent/"'));
  const allData = structuredData(post);
  const article = allData.find((data) => data["@type"] === "BlogPosting");
  assert.equal(article.mainEntityOfPage, site + articlePath);
  assert.equal(article.author.name, "Egbe");
  assert.ok(post.toLowerCase().includes(`datetime="${article.datePublished}"`));
  assert.match(article.image, /^https:\/\/egbe\.ai\/blog-media\/.+\.png$/);
  const image = await readFile(new URL(`../out${new URL(article.image).pathname}`, import.meta.url));
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  const breadcrumbs = allData.find((data) => data["@type"] === "BreadcrumbList");
  assert.equal(breadcrumbs.itemListElement.at(-1).item, site + articlePath);
  assert.ok(sitemap.includes(`<loc>${site}${articlePath}</loc>`));
  assert.ok(sitemap.includes(`<loc>${site}/blog/</loc>`));
  assert.doesNotMatch(sitemap, /\/p\/|\/iia\/|\/research\/|\/g\/|\/i\/|\/t\/|\/x\/|\/y\/|\/404|\.well-known|\/career\/ai-engineer/);
  assert.ok(robots.includes(`Sitemap: ${site}/sitemap.xml`));
});

test("tools have static discovery, calculation guidance and no session recorder", async () => {
  const catalog = "/tools/";
  const calculator = catalog + "google-ads-budget-calculator/";
  const [home, hub, tool, sitemap] = await Promise.all(
    ["index.html", catalog.slice(1) + "index.html", calculator.slice(1) + "index.html", "sitemap.xml"].map(file => get("out/" + file))
  );
  const trial = catalog + "free-trial-payback-calculator/";
  const payback = await get("out" + trial + "index.html");
  assert.ok(hub.includes('href="' + trial + '"'));
  assert.ok(payback.includes('href="/tools/"'));
  assert.match(payback, /How to check by hand/);
  assert.ok(payback.includes("The $60 left covers the bill exactly"));
  assert.equal(await get("out/tools/trial-payback.js"), await get("public/tools/trial-payback.js"));
  assert.match(home, /href="\/tools\/">Tools/);
  assert.ok(hub.includes('href="' + calculator + '"'));
  assert.ok(hub.includes('href="https://scan.egbe.ai/"'));
  for (const [path, html] of [[catalog, hub], [calculator, tool], [trial, payback]]) {
    assert.ok(html.includes('rel="canonical" href="' + site + path + '"'));
    assert.equal(sitemap.split('<loc>' + site + path + '</loc>').length, 2);
    assert.doesNotMatch(html, /recorder\.js|googletagmanager|Private preview|noindex/i);
    assert.match(html, /data-auto-track="false"/);
    assert.match(html, /name="description"/);
  }
  assert.ok(tool.includes('href="/tools/"'));
  assert.ok(tool.includes("Work it out by hand") && tool.includes("$22.72") && tool.includes("$30.01"));
  assert.equal(await get("out/tools/ads-budget.js"), await get("public/tools/ads-budget.js"));
});

test("catalog, topics and archive cover the same published articles as the sitemap", async () => {
  const index = JSON.parse(await get("out/blog/search-index.json"));
  const sitemap = await get("out/sitemap.xml");
  const paths = [...sitemap.matchAll(/<loc>https:\/\/egbe\.ai(\/blog\/[^<]*)<\/loc>/g)].map(match => match[1]);
  const catalog = paths.filter(path => /^\/blog\/(?:topics\/[^/]+\/|page\/\d+\/)?$/.test(path));
  const articles = paths.filter(path => !catalog.includes(path));
  assert.deepEqual(index.map(card => card.path).sort(), articles.sort());
  assert.equal(catalog.filter(path => path.includes("/topics/")).length, 3);
  const pages = [];
  const topics = [];
  for (const path of catalog) {
    const html = await get("out" + path + "index.html");
    assert.ok(html.includes('rel="canonical" href="' + site + path + '"'));
    assert.doesNotMatch(html, /recorder\.js|noindex|nosnippet/i);
    const crumbs = structuredData(html).find(item => item["@type"] === "BreadcrumbList");
    assert.equal(crumbs.itemListElement.at(-1).item, site + path);
    const cards = [...html.matchAll(/<a class="blog-card [^"]+" href="([^"]+)"/g)].map(match => match[1]);
    assert.ok(cards.length);
    (path.includes("/topics/") ? topics : pages).push(...cards);
    if (path === "/blog/") {
      for (const href of articles) assert.ok(html.includes('href="' + href + '"'), href);
    }
  }
  assert.deepEqual(pages.sort(), articles);
  assert.deepEqual(topics.sort(), articles);
  for (const card of index) {
    assert.ok(card.headings.length && card.topic && card.tags.length);
    const html = await get("out" + card.path + "index.html");
    assert.ok(html.includes("recorder.js"));
    assert.equal(structuredData(html).find(item => item["@type"] === "BlogPosting").headline, card.title);
  }
});

test("article navigation uses published topics and distinct recommendations within the rollout", async () => {
  const index = JSON.parse(await get("out/blog/search-index.json"));
  const guides = new Map();
  for (const card of index) {
    const html = await get("out" + card.path + "index.html");
    const nav = html.match(/<nav class="reading-links".*?<\/nav>/s);
    if (!nav) continue;
    const crumbs = structuredData(html).find(item => item["@type"] === "BreadcrumbList").itemListElement;
    assert.equal(crumbs.length, 4);
    assert.equal(crumbs[2].name, card.topic);
    const topic = new URL(crumbs[2].item).pathname;
    assert.ok(html.includes('href="' + topic + '"'));
    assert.ok((await get("out" + topic + "index.html")).includes('href="' + card.path + '"'));
    assert.equal(crumbs[3].item, site + card.path);
    const next = [...nav[0].matchAll(/href="([^"]+)"/g)].map(match => match[1]);
    assert.equal(next.length, 2);
    assert.equal(new Set(next).size, 2);
    assert.ok(!next.includes(card.path));
    guides.set(card.path, next);
  }
  assert.ok(guides.has("/blog/review-an-ai-marketing-experiment/"));
  for (const next of guides.values()) {
    for (const path of next) assert.ok(guides.has(path), path);
  }
});
