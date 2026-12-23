// Redraws every logo PNG in logos/2K and logos/4K from _render.html.
// Run from the repository root after `npm ci` and `npx playwright install chromium`:
//   node logos/_render.mjs
// The page loads Figtree from Google Fonts, so this needs a network connection.
import { mkdir, writeFile } from "node:fs/promises";
import { crc32, deflateSync } from "node:zlib";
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

// The browser's own PNG encoder favours speed and writes files about three times larger.
// Per row, pick the filter that leaves the smallest residue, then deflate at the highest level.
function encodePng(rgba, width, height, opaque) {
  const bpp = opaque ? 3 : 4, stride = width * bpp;
  const rows = Buffer.alloc(height * stride);
  for (let i = 0, o = 0; i < rgba.length; i += 4) {
    rows[o++] = rgba[i]; rows[o++] = rgba[i + 1]; rows[o++] = rgba[i + 2];
    if (!opaque) rows[o++] = rgba[i + 3];
  }
  const raw = Buffer.alloc(height * (stride + 1));
  const candidates = [0, 1, 2, 3, 4].map(() => Buffer.alloc(stride));
  for (let y = 0; y < height; y++) {
    const row = y * stride;
    let best = 0, bestSum = Infinity;
    candidates.forEach((out, type) => {
      let sum = 0;
      for (let x = 0; x < stride; x++) {
        const left = x >= bpp ? rows[row + x - bpp] : 0;
        const up = y ? rows[row + x - stride] : 0;
        const corner = y && x >= bpp ? rows[row + x - stride - bpp] : 0;
        let predicted = 0;
        if (type === 1) predicted = left;
        else if (type === 2) predicted = up;
        else if (type === 3) predicted = (left + up) >> 1;
        else if (type === 4) {
          const p = left + up - corner, a = Math.abs(p - left), b = Math.abs(p - up), c = Math.abs(p - corner);
          predicted = a <= b && a <= c ? left : b <= c ? up : corner;
        }
        const value = (rows[row + x] - predicted) & 255;
        out[x] = value;
        sum += value < 128 ? value : 256 - value;
      }
      if (sum < bestSum) { bestSum = sum; best = type; }
    });
    raw[y * (stride + 1)] = best;
    candidates[best].copy(raw, y * (stride + 1) + 1);
  }
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0);
    body.copy(out, 4);
    out.writeUInt32BE(crc32(body), body.length + 4);
    return out;
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, opaque ? 2 : 6, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0)),
  ]);
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL("_render.html", import.meta.url).href, { waitUntil: "networkidle" });
  for (const [folder, width] of [["2K", 2048], ["4K", 4096]]) {
    await mkdir(new URL(folder + "/", import.meta.url), { recursive: true });
    for (const [name, [bg, text, dot]] of Object.entries(variants)) {
      const { height } = await page.evaluate(options => renderLogo(options), { width, bg, text, dot });
      const pixels = Buffer.from(await page.evaluate(() => logoPixels()), "base64");
      await writeFile(new URL(`${folder}/${name}-${width}.png`, import.meta.url),
        encodePng(pixels, width, height, bg !== "transparent"));
    }
  }
} finally {
  await browser.close();
}
