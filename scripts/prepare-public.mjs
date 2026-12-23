import { cp, readFile, writeFile } from "node:fs/promises";
import { renderStandalone } from "./static-shell.mjs";

// Branch-based Pages still serves these files from the repository root.
// Reuse them at the same URLs in Next.js without tracking a second copy.
const paths = [
  ".nojekyll", ".well-known", "CNAME", "assets", "attribution.js", "career",
  "consent.js", "favicon.svg", "g", "i", "iia", "logos", "og-image.png", "pricing", "privacy", "research", "shots", "t", "terms", "x", "y",
];

await Promise.all(paths.map((path) => cp(
  new URL(`../${path}`, import.meta.url),
  new URL(`../public/${path}`, import.meta.url),
  { recursive: true },
)));

const styles = await Promise.all(["site-header", "site-footer", "agent-install"].map(name =>
  readFile(new URL(`../components/${name}.css`, import.meta.url), "utf8")
));
await writeFile(new URL("../public/site-shell.css", import.meta.url), styles.join("\n"));

// Leave redirect documents, including career/ai-engineer, byte-for-byte intact.
await Promise.all(["pricing", "terms", "privacy", "career", "logos"].map(section =>
  renderStandalone(section + "/index.html", section)
));
