import { copyFile, readFile, writeFile } from "node:fs/promises";

// GitHub Pages serves this file for arbitrary paths, including /p/<code>.
// Keep the original branded 404 and its pre-render promotion redirect intact.
await copyFile(new URL("../404.html", import.meta.url), new URL("../out/404.html", import.meta.url));

// Use the published article HTML so headings added outside the table of contents
// are searchable too. Never crawl the source directory or index a preview draft.
const index = new URL("../out/blog/search-index.json", import.meta.url);
const cards = JSON.parse(await readFile(index, "utf8"));
for (const card of cards) {
  const html = await readFile(new URL("../out" + card.path + "index.html", import.meta.url), "utf8");
  const headings = [...html.matchAll(/<h[23]\b[^>]*>(.*?)<\/h[23]>/gs)].map(([, text]) =>
    text.replace(/<[^>]*>/g, "").replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"'));
  card.headings = [...new Set([...card.headings, ...headings])];
}
await writeFile(index, JSON.stringify(cards));
