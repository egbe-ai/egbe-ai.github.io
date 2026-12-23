import { copyFile, readFile, writeFile } from "node:fs/promises";
import { renderStandalone } from "./static-shell.mjs";

// GitHub Pages serves this file for arbitrary paths, including /p/<code>.
// Keep the original branded 404 and its pre-render promotion redirect intact.
await renderStandalone("404.html", "error", "out");
// The export also contains directory forms of Next's default error page.
for (const path of ["404", "_not-found"]) {
  await copyFile(new URL("../out/404.html", import.meta.url), new URL("../out/" + path + "/index.html", import.meta.url));
}

// Use the published article HTML so headings added outside the table of contents
// are searchable too. Never crawl the source directory or index a preview draft.
const index = new URL("../out/blog/search-index.json", import.meta.url);
const cards = JSON.parse(await readFile(index, "utf8"));
for (const card of cards) {
  const html = await readFile(new URL("../out" + card.path + "index.html", import.meta.url), "utf8");
  // Common navigation and the installation dialog are not article keywords.
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  if (!main) throw new Error("Missing article content at " + card.path);
  const headings = [...main.matchAll(/<h[23]\b[^>]*>(.*?)<\/h[23]>/gs)].map(([, text]) =>
    text.replace(/<[^>]*>/g, "").replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"'));
  card.headings = [...new Set([...card.headings, ...headings])];
}
await writeFile(index, JSON.stringify(cards));
