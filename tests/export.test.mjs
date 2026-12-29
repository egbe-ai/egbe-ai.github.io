import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { test } from "node:test";

const site = "https://egbe.ai";
const channels = ["google-search-ads", "meta-ads", "reddit-ads", "openai-ads", "linkedin-ads"];
const articlePath = "/blog/bring-your-own-ai-agent/";
const get = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

function structuredData(document) {
  return [...document.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .flatMap(([, value]) => { const data = JSON.parse(value); return data["@graph"] ?? data; });
}

test("original routes, promo redirect, public verification and assets survive export", async () => {
  for (const path of [
    "CNAME", ".nojekyll", ".well-known/glama.json", ".well-known/mcp-registry-auth",
    "attribution.js", "consent.js", "iia/index.html", "research/index.html",
    "g/index.html", "i/index.html", "t/index.html", "x/index.html", "y/index.html", "logos/_render.html", "career/ai-engineer/index.html",
  ]) {
    assert.equal(await get(`out/${path}`), await get(path), path);
  }
  for (const file of ["404.html", "career/index.html", "logos/index.html",
    "pricing/index.html", "privacy/index.html", "terms/index.html"]) {
    const original = await get(file);
    const page = await get("out/" + file);
    // Keep every original head tag (including redirects and consent settings),
    // page contents and inline scripts unchanged around the common navigation.
    assert.ok(page.startsWith(original.split("</head>")[0]), file);
    assert.ok(page.includes(original.match(/<main\b[^>]*>[\s\S]*?<\/main>/)[0]), file);
    for (const script of original.match(/<script\b[^>]*>[\s\S]*?<\/script>/g) ?? []) {
      assert.ok(page.includes(script), file);
    }
    assert.ok(page.includes('href="/site-shell.css?v=3"'), file);
    assert.equal(page.match(/id="install-pop"/g)?.length, 1, file);
  }
  assert.match(await get("out/pricing/index.html"), /data-umami-event="pricing_page_nav_sign_up"/);
  assert.match(await get("out/404.html"), /name="robots" content="noindex"/);
  assert.match(await get("out/404.html"), /var prefix = "\/p\/"/);
});

test("all public pages share the short primary navigation and the same 12 menu solutions", async () => {
  const paths = [...(await get("out/sitemap.xml")).matchAll(/<loc>https:\/\/egbe\.ai(\/[^<]*)<\/loc>/g)]
    .map(match => match[1] + "index.html");
  const home = await get("out/index.html");
  const destinations = html => Array.from(html.matchAll(/<a [^>]*href="([^"]+)"/g), match => match[1]);
  const anchors = ["how", "pricing"];
  // The footer still links to the sections that left the header.
  for (const id of [...anchors, "product", "why", "mission", "team", "faq"]) assert.match(home, new RegExp('<section [^>]*id="' + id + '"'));
  const menuSolutions = destinations(home.match(/<header id="nav"[\s\S]*?<\/header>/)[0])
    .filter(href => /^\/solutions\/[^/]+\/$/.test(href));
  assert.equal(new Set(menuSolutions).size, 12);
  for (const file of [...paths, "/404.html", "/logos/index.html"]) {
    const page = await get("out" + file);
    const headers = page.match(/<header id="nav"[\s\S]*?<\/header>/g);
    assert.equal(headers?.length, 1, file);
    const isHome = file === "/index.html";
    assert.deepEqual(destinations(headers[0]), [
      isHome ? "#top" : "/", ...menuSolutions, "/solutions/", "/tools/",
      ...anchors.map(id => isHome ? "#" + id : id === "pricing" ? "/pricing/" : "/#" + id),
      "/blog/", "https://docs.egbe.ai/", "https://dashboard.egbe.ai/",
    ], file);
    assert.ok(page.includes('/site-header.js') && page.includes('/agent-install.js'), file);
  }
});

test("every page exports one shared footer with crawlable links to all solutions", async () => {
  const files = await readdir(new URL("../out/", import.meta.url), { recursive: true });
  const skipped = new Set(["g", "i", "t", "x", "y", "iia", "research", "career/ai-engineer"]
    .map(folder => folder + "/index.html"));
  skipped.add("logos/_render.html");
  const home = await get("out/index.html");
  const directory = html => Array.from(html.matchAll(/<a [^>]*href="(\/solutions\/[^"/]+\/)"/g), match => match[1]);
  const solutions = [...new Set(directory((await get("out/solutions/index.html")).match(/<main\b[\s\S]*?<\/main>/)[0]))];
  const canonical = html => html.replaceAll("blog_footer", "footer").replaceAll("<!-- -->", "");
  const reference = canonical(home.match(/<footer\b[\s\S]*?<\/footer>/)[0]);
  assert.equal(new Set(solutions).size, 21);
  assert.deepEqual(directory(reference), solutions);
  const profiles = {
    LinkedIn: "https://www.linkedin.com/company/egbe-ai/",
    X: "https://x.com/Egbe_ai",
    YouTube: "https://www.youtube.com/@egbe-ai",
    Reddit: "https://www.reddit.com/user/EgbeAI/",
  };
  for (const [name, url] of Object.entries(profiles)) {
    assert.ok(reference.includes(`href="${url}" aria-label="${name}"`), name);
  }
  assert.deepEqual(structuredData(home).find(data => data["@type"] === "Organization").sameAs, Object.values(profiles));
  const groups = Array.from(reference.matchAll(/<h2 id="footer-[^"]+">([^<]+)<\/h2>/g), m => m[1].replaceAll("&amp;", "&"));
  assert.deepEqual(groups, ["Grow organically", "Test & scale paid channels", "Choose your next channel",
    "Product", "Resources", "Company"]);
  for (const href of reference.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
    const { pathname, hash } = new URL(href[1], site);
    assert.ok(files.includes(pathname.slice(1) + "index.html"), href[1]);
    if (hash) assert.ok(home.includes('id="' + hash.slice(1) + '"'), href[1]);
  }
  for (const file of files.filter(file => file.endsWith(".html") && !skipped.has(file))) {
    const page = await get("out/" + file);
    const footers = page.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/g);
    assert.equal(footers?.length, 1, file);
    assert.equal(canonical(footers[0]), reference, file);
    assert.ok(page.includes("/site-footer.js"), file);
    if (file.startsWith("blog/")) assert.match(footers[0], /utm_campaign=blog_footer"/);
  }
  const index = JSON.parse(await get("out/blog/search-index.json"));
  for (const post of index) {
    assert.ok(!post.headings.includes("Test & scale paid channels"), post.path);
  }
});

test("landing stays HTML-first and only consent-eligible tracker tags are emitted", async () => {
  const home = await get("out/index.html");
  assert.match(home, /<h1>.*Find customers on autopilot.*with the AI agent you already use\.<\/span><\/h1>/);
  assert.match(home, /<link rel="canonical" href="https:\/\/egbe\.ai\/"\/>/);
  for (const label of ["Primary", "Footer"]) {
    const nav = home.match(new RegExp(`<nav[^>]*aria-label="${label}"[^>]*>([\\s\\S]*?)<\\/nav>`))?.[1];
    assert.match(nav ?? "", /href="\/blog\/"[^>]*>Blog<\/a>/, label);
  }
  assert.match(home, /data-umami-event="hero_install_with_agent"/);
  // Both versions of the first-screen test are in the markup; without JavaScript version A shows.
  assert.match(home, /class="[^"]*\bhero-b\b[^"]*"[^>]*data-umami-event="hero_get_credits"/);
  assert.match(home, /data-umami-event="hero_book_demo"/);
  assert.match(home, /href="https:\/\/calendly\.com\/azamat-khalilov-egbe\/30min"/);
  assert.equal((home.match(/<script\b[^>]*type="text\/plain"[^>]*data-consent/g) ?? []).length, 7);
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
  assert.ok(payback.includes("That covers 80% with $40 still to go"));
  assert.equal(await get("out/tools/trial-payback.js"), await get("public/tools/trial-payback.js"));
  assert.match(home, /href="\/tools\/">Free tools/);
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
  assert.ok(tool.includes("How to check by hand") && tool.includes("$22.72") && tool.includes("$30.01"));
  for (const id of ["loss-limit-and-sales", "buyers-on-different-plans", "two-separate-fees"]) {
    assert.ok(tool.includes('id="' + id + '"'));
  }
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

test("the Solutions menu, static catalog and structured data agree on every destination", async () => {
  const hub = await get("out/solutions/index.html");
  const url = site + "/solutions/";
  assert.ok(hub.includes(`rel="canonical" href="${url}"`));
  assert.equal((await get("out/sitemap.xml")).split(`<loc>${url}</loc>`).length - 1, 1);
  const collection = structuredData(hub).find(data => data["@type"] === "CollectionPage");
  assert.equal(collection.url, url);
  const items = collection.mainEntity.itemListElement;
  assert.equal(items.length, 21);
  const sitemap = await get("out/sitemap.xml");
  const headings = new Set();
  const descriptions = new Set();
  const titles = new Set();
  const results = new Set();
  assert.equal(new Set(items.map(item => item.url)).size, items.length);
  const pages = await Promise.all(["", "blog/", "tools/", "solutions/", "solutions/reddit-marketing/"].map(path => get(`out/${path}index.html`)));
  for (const item of items) {
    const { pathname, hash } = new URL(item.url);
    assert.equal(hash, "");
    const id = pathname.split("/").at(-2);
    assert.equal(item.url, url + id + "/");
    assert.ok(hub.includes(`id="${id}"`));
    assert.ok(hub.includes(`href="${pathname}"`));
    const page = await get("out" + pathname + "index.html");
    assert.ok(page.includes(`rel="canonical" href="${item.url}"`));
    assert.equal(sitemap.split(`<loc>${item.url}</loc>`).length - 1, 1);
    const schema = structuredData(page).find(data => data["@type"] === "WebPage");
    assert.equal(schema.url, item.url);
    assert.deepEqual(schema.breadcrumb.itemListElement.map(entry => entry.item), [site + "/", url, item.url]);
    const main = page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
    const headingsOnPage = [...main.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/g)];
    assert.equal(headingsOnPage.length, 1);
    headings.add(headingsOnPage[0][1]);
    descriptions.add(schema.description);
    titles.add(schema.name);
    assert.ok(schema.name.endsWith(" | Egbe"));
    for (const [, result] of main.matchAll(/>What you get<\/span><p>([^<]+)<\/p>/g)) results.add(result);
    const count = id === "pricing-research" ? 1 : id === "reddit-marketing" || channels.includes(id) ? 4 : 3;
    assert.ok(main.includes('href="#capabilities"'));
    assert.equal((main.match(/aria-controls="steps-/g) || []).length, count, id);
    assert.equal((main.match(/>What you get<\/span>/g) || []).length, count, id);
    assert.equal((main.match(/<h3>[^<]+<\/h3>/g) || []).length >= count * 3, true, id);
    assert.doesNotMatch(main, /Illustrative example|Choose the searches|Who is buying software|groomers|See an example|\$1\.50 per click/i);
    assert.match(main, /id="capabilities-title"[^>]*>[^<]+<\/h2>/);
    assert.ok(main.indexOf('id="capabilities"') < main.indexOf('id="questions"'));
    if (id !== "reddit-marketing") assert.doesNotMatch(main, /example-output|Explore the example/);
    assert.doesNotMatch(main, /href="https:\/\/egbe\.dev\/(skills|playbooks)\//, id);
    assert.equal((main.match(/<span [^>]*data-method="/g) || []).length, count * 3, id);
    const workflow = {
      "competitor-ads": "archives",
      "customer-reviews": "reviews",
      "keyword-research": "keywords",
      "market-expansion": "markets",
      "pricing-research": "pricing",
      "seo-content": "keywords",
    }[id];
    if (workflow) assert.ok(main.includes('data-method="' + workflow + '"'), id);
    for (const section of ["demo", "capabilities", "questions"]) assert.ok(main.includes('id="' + section + '"'));
    assert.equal((main.match(/>Sign up free <span/g) || []).length >= 3, true);
    for (const [, path] of main.matchAll(/href="(\/(?:blog|tools)\/[^"#?]*)/g)) {
      await get("out" + path + "index.html");
    }
    const icon = `/solutions/icons/${id}.svg`;
    assert.match(await get("out" + icon), /<svg\b/);
    for (const page of pages) {
      const footer = page.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0];
      assert.ok(footer.includes(`href="${pathname}"`), item.name);
      assert.doesNotMatch(page, /<a [^>]*data-install-open[^>]*data-umami-event/);
    }
  }
  assert.equal(headings.size, 21);
  assert.equal(descriptions.size, 21);
  assert.equal(titles.size, 21);
  assert.equal(results.size, 67);
  for (const [, path] of hub.matchAll(/href="(\/(?:blog|tools)\/[^"]*)"/g)) {
    await get(`out${path}index.html`);
  }
});

test("paid channels stay together and explain Egbe account access before signup", async () => {
  const footer = (await get("out/index.html")).match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)[0];
  const group = footer.split("Test &amp; scale paid channels</h2>")[1].split("</ul>")[0];
  assert.deepEqual([...group.matchAll(/href="\/solutions\/([^/]+)\/"/g)].map(([, id]) => id),
    [...channels, "ad-spend", "campaign-landing-pages"]);
  for (const id of channels) {
    const page = await get(`out/solutions/${id}/index.html`);
    const hero = page.match(/<section\b[^>]*id="start"[^>]*>([\s\S]*?)<\/section>/)[1];
    const benefit = hero.match(/<strong>([^<]+)<\/strong>/)?.[1];
    assert.match(benefit, /Egbe’s .*account/i, id);
    assert.ok(hero.indexOf(benefit) < hero.indexOf("Sign up free"), id);
    const faq = page.match(/<section\b[^>]*aria-labelledby="questions"[^>]*>([\s\S]*?)<\/section>/)[1];
    assert.match(faq, /Egbe Wallet/);
    assert.match(faq, /How do I turn the ads on/);
    assert.match(faq, /scheduled tasks/);
    assert.doesNotMatch(faq, /These prompts leave the campaign paused/);
    assert.match(hero, /launch/i, id);
    for (const task of ["plan", "launch", "monitor", "optimize"]) {
      assert.ok(page.includes('id="steps-' + task + '"'), id + " " + task);
    }
    if (id === "google-search-ads") {
      assert.match(page, /Google Search playbook/);
      assert.match(page, /Google Ads skill/);
      assert.match(hero, /launch campaigns.*monitor.*adjust spend/i);
      assert.match(faq, /You manage ads, targeting, keywords, bids and conversion setup in Google Ads/);
      assert.match(page, /keyword_economics/);
      assert.match(faq, /Settings → Integrations → Connect Google Ads/);
      assert.match(page, /estimated bid ranges/);
    }
    assert.match(faq, /reserve (?:Wallet )?funds/);
    if (id === "meta-ads" || id === "reddit-ads") assert.match(faq, /paused campaign can reserve/);
    if (id === "google-search-ads") assert.match(benefit, /approv/i);
    if (id === "meta-ads") assert.match(faq, /separate campaign for each platform/);
    if (id === "openai-ads") {
      assert.match(benefit, /egbe\.app/);
      assert.match(faq, /business account in a supported country/);
      assert.match(faq, /twice the daily average/);
      assert.match(faq, /For campaigns in Egbe’s account/);
    }
  }
});

test("solution outcomes and copyable prompts cover missing access and evidence", async () => {
  const cases = [
    ["free-tools", "build", /specification.*pending checks/, /working project.*permission to build.*list untested cases/],
    ["growth-review", "test", /measurement plan if the cause is unclear/, /signup counts alone.*upload attempts and completions.*Stop before recommending a change/],
    ["meta-ads", "launch", /still needs verification/, /original plan and token.*expect=PAUSED.*Do not create a duplicate.*separate launch approval/],
    ["openai-ads", "optimize", /suggested edit with manual steps/, /own Ads Manager or you lack edit access.*manual steps.*Do not change anything.*Stop there/],
  ];
  for (const [slug, flow, outcome, limit] of cases) {
    const page = await get(`out/solutions/${slug}/index.html`);
    const panel = page.split(`id="steps-${flow}"`)[1].split("</noscript>")[0];
    assert.match(panel.match(/What you get<\/span><p>(.*?)<\/p>/)[1], outcome, slug);
    assert.match(panel.split("<noscript>")[1], limit, slug);
  }
});

test("the Reddit solution has its own canonical page, breadcrumbs and sitemap entry", async () => {
  const page = await get("out/solutions/reddit-marketing/index.html");
  const url = site + "/solutions/reddit-marketing/";
  assert.ok(!page.includes("recorder.js"));
  assert.ok(page.includes("analytics.hz.egbe.dev/script.js"));
  assert.ok(page.includes(`rel="canonical" href="${url}"`));
  assert.equal(page.match(/<h1\b/g)?.length, 1);
  assert.equal((await get("out/sitemap.xml")).split(`<loc>${url}</loc>`).length - 1, 1);
  const data = structuredData(page).find(item => item["@type"] === "WebPage");
  assert.equal(data.url, url);
  assert.deepEqual(data.breadcrumb.itemListElement.map(item => item.item), [site + "/", site + "/solutions/", url]);
});

test("solution guides stay out of blog search and link to published articles in reading order", async () => {
  const index = JSON.parse(await get("out/blog/search-index.json"));
  assert.ok(index.every(card => !("solutions" in card) && !("previewOnly" in card)));
  const html = await get("out/solutions/reddit-marketing/index.html");
  const block = html.match(/<section [^>]*id="related-guides"[^>]*>[\s\S]*?<\/section>/)?.[0];
  if (!block) {
    assert.notEqual(process.env.BLOG_PREVIEW_DRAFTS, "1", "Expected the staged Reddit reading list");
    assert.ok(!html.includes("solutions_reddit-marketing_guide_"));
    return;
  }
  assert.ok(html.indexOf('id="questions"') < html.indexOf(block));
  assert.ok(html.indexOf(block) < html.indexOf("Find your first thread to answer"));
  const links = [...block.matchAll(/<a href="([^"]+)" data-umami-event="solutions_reddit-marketing_guide_(\w+)"/g)];
  const steps = links.map(match => match[2]);
  assert.ok(steps.length);
  assert.deepEqual(steps, ["start", "apply", "measure"].filter(step => steps.includes(step)));
  assert.equal(new Set(links.map(match => match[1])).size, links.length);
  for (const [, path] of links) {
    const article = index.find(card => card.path === path);
    assert.ok(article && block.includes('src="' + article.image + '"'), path);
    assert.ok((await get("out" + path + "index.html")).includes('rel="canonical" href="' + site + path + '"'));
  }
});
