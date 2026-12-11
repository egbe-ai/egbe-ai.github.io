import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const port = Number(process.env.PORT ?? 4173);
const mime = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json",
  ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png",
  ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".ttf": "font/ttf",
};

function send(request, response, file, status) {
  response.writeHead(status, { "Content-Type": mime[extname(file)] ?? "application/octet-stream" });
  if (request.method === "HEAD") {
    response.end();
  } else {
    createReadStream(file).on("error", () => response.destroy()).pipe(response);
  }
}

const server = createServer(async (request, response) => {
  if (!["GET", "HEAD"].includes(request.method)) {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  try {
    const url = new URL(request.url, "http://localhost");
    let file = resolve(root, "." + decodeURIComponent(url.pathname));
    if (relative(root, file).startsWith("..")) throw new Error("Outside the export");
    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        response.writeHead(308, { Location: url.pathname + "/" + url.search }).end();
        return;
      }
      file = resolve(file, "index.html");
    }
    if (!(await stat(file)).isFile()) throw new Error("Not a file");
    send(request, response, file, 200);
  } catch {
    send(request, response, resolve(root, "404.html"), 404);
  }
});

server.listen(port, "127.0.0.1", () => console.log(`Egbe export: http://127.0.0.1:${server.address().port}/`));
