import { copyFile } from "node:fs/promises";

// GitHub Pages serves this file for arbitrary paths, including /p/<code>.
// Keep the original branded 404 and its pre-render promotion redirect intact.
await copyFile(new URL("../404.html", import.meta.url), new URL("../out/404.html", import.meta.url));
