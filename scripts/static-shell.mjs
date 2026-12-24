import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AgentInstall } from "../components/agent-install.tsx";
import { SiteFooter } from "../components/site-footer.tsx";
import { SiteHeader } from "../components/site-header.tsx";

const footer = renderToStaticMarkup(createElement(SiteFooter));
const dialog = renderToStaticMarkup(createElement(AgentInstall));

// Preserve the original documents, metadata, consent scripts and page contents.
// Replace only the header and footer around <main> in the exported copies.
export async function renderStandalone(file, section, directory = "public") {
  const html = await readFile(new URL("../" + file, import.meta.url), "utf8");
  const masthead = /<body>\s*(?:<(header|nav)\b[^>]*>[\s\S]*?<\/\1>\s*)?(?=<main\b)/;
  if (!masthead.test(html)) throw new Error("Check standalone page structure in " + file);
  const header = renderToStaticMarkup(createElement(SiteHeader, { section }));
  const font = html.includes("fonts.googleapis.com/css2?family=Figtree") ? "" :
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&display=swap">';
  const afterMain = /<\/main>(?:\s*<footer\b[^>]*>[\s\S]*?<\/footer>)?/;
  if (!afterMain.test(html)) throw new Error("Missing main content in " + file);
  const settings = html.includes('src="/consent.js"') ? "" :
    '<script defer src="/consent.js" data-egbe-settings-only></script>';
  const result = html
    .replace("</head>", () => `${font}
    <link rel="stylesheet" href="/site-shell.css?v=3">
    <script defer src="/site-header.js"></script>
    <script defer src="/site-footer.js"></script>
    ${settings}
    <script defer src="/agent-install.js?v=3"></script>
</head>`)
    .replace(masthead, () => "<body>\n" + header + "\n")
    .replace(afterMain, () => "</main>\n" + footer)
    .replace("</body>", () => dialog + "\n</body>");
  await writeFile(new URL("../" + directory + "/" + file, import.meta.url), result);
}
