// Redraws every logo PNG in logos/2K and logos/4K from _render.html.
// Run from the repository root after `npm ci` and `npx playwright install chromium`:
//   node logos/_render.mjs
// The page loads Figtree from Google Fonts, so this needs a network connection.
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const ink = "#1B1C2E", night = "#171721", accent = "#5266EB", accentOnDark = "#7D8CFF", white = "#FFFFFF";

// name: [background, wordmark, full stop]. Keep the names: other pages link to these files.
const variants = {
  "logo": ["#F3F4F9", ink, accent],
  "white-bg": [white, ink, accent],
  "gray-bg": ["#E3E5EE", ink, accent],
  "navy-bg": [ink, white, accentOnDark],
  "dark-whitedot": [night, white, white],
  "dark-accent": [night, accentOnDark, accentOnDark],
  "accent-bg": [accent, white, ink],
  "accent-bg-white": [accent, white, white],
  "mono-black": [white, "#000000", "#000000"],
  "mono-white": ["#000000", white, white],
  "transparent-dark": ["transparent", ink, accent],
  "transparent-light": ["transparent", white, accentOnDark],
  "transparent-accent": ["transparent", accent, accent],
};

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL("_render.html", import.meta.url).href, { waitUntil: "networkidle" });
  for (const [folder, width] of [["2K", 2048], ["4K", 4096]]) {
    await mkdir(new URL(folder + "/", import.meta.url), { recursive: true });
    for (const [name, [bg, text, dot]] of Object.entries(variants)) {
      const url = await page.evaluate(options => renderLogo(options), { width, bg, text, dot });
      await writeFile(new URL(`${folder}/${name}-${width}.png`, import.meta.url), Buffer.from(url.split(",")[1], "base64"));
    }
  }
} finally {
  await browser.close();
}
