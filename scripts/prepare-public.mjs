import { cp } from "node:fs/promises";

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
