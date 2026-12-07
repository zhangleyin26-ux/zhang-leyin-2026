import { exec } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const noBrowser = process.argv.includes("--no-browser");
const host = "127.0.0.1";
const port = Number(process.env.PUZZLE_EDITOR_PORT || 8765);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".ogv": "video/ogg",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".webm": "audio/webm",
};

function parseRange(rangeHeader, size) {
  if (!rangeHeader) {
    return null;
  }

  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
  if (!match) {
    return { invalid: true };
  }

  const startText = match[1];
  const endText = match[2];
  if (!startText && !endText) {
    return { invalid: true };
  }

  if (!startText) {
    const suffixLength = Number(endText);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) {
      return { invalid: true };
    }
    return {
      start: Math.max(0, size - suffixLength),
      end: size - 1,
    };
  }

  const start = Number(startText);
  const end = endText ? Number(endText) : size - 1;
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    start < 0 ||
    end < start ||
    start >= size
  ) {
    return { invalid: true };
  }

  return { start, end: Math.min(end, size - 1) };
}

const server = http.createServer((request, response) => {
  try {
    const requestUrl = new URL(request.url || "/", "http://localhost");
    if (requestUrl.pathname === "/__health") {
      response.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      });
      response.end(
        JSON.stringify({
          ok: true,
          app: "mijing-puzzle-editor",
          port,
          startedAt: process.startedAt,
        }),
      );
      return;
    }
    if (requestUrl.pathname === "/__shutdown" && request.method === "POST") {
      response.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      });
      response.end(JSON.stringify({ ok: true }));
      setTimeout(() => {
        server.close(() => process.exit(0));
      }, 50);
      return;
    }
    let relative = decodeURIComponent(requestUrl.pathname).replace(/^\/+/, "");
    if (!relative) {
      relative = "index.html";
    }
    let candidate = path.resolve(root, relative);
    const rootPrefix = `${path.resolve(root)}${path.sep}`;
    if (!candidate.toLowerCase().startsWith(rootPrefix.toLowerCase())) {
      response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Forbidden");
      return;
    }
    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
      candidate = path.join(candidate, "index.html");
    }
    if (!fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }
    const stats = fs.statSync(candidate);
    const contentType =
      contentTypes[path.extname(candidate).toLowerCase()] ||
      "application/octet-stream";
    const range = parseRange(request.headers.range, stats.size);
    if (range?.invalid) {
      response.writeHead(416, {
        "Content-Type": contentType,
        "Content-Range": `bytes */${stats.size}`,
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-store",
      });
      response.end();
      return;
    }

    if (range) {
      const contentLength = range.end - range.start + 1;
      response.writeHead(206, {
        "Content-Type": contentType,
        "Content-Length": contentLength,
        "Content-Range": `bytes ${range.start}-${range.end}/${stats.size}`,
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-store",
      });
      if (request.method === "HEAD") {
        response.end();
        return;
      }
      fs.createReadStream(candidate, range).pipe(response);
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": stats.size,
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store",
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    fs.createReadStream(candidate).pipe(response);
  } catch (error) {
    response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Server error");
    console.error(error);
  }
});
process.startedAt = new Date().toISOString();

function listen() {
  server.once("error", (error) => {
    console.error(error);
    process.exitCode = 1;
  });
  server.listen(port, host, () => {
    const url = `http://${host}:${port}/`;
    console.log(`Puzzle Editor is running: ${url}`);
    console.log("This server is persistent when launched by start-editor.cmd.");
    if (!noBrowser) {
      exec(`start "" "${url}"`);
    }
  });
}

listen();
