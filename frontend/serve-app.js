const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = Number(process.env.PORT) || 3000;
const OUT_DIR = path.join(__dirname, "out");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

function resolveFile(urlPath) {
  const clean = decodeURIComponent((urlPath || "/").split("?")[0]);
  const safePath = path.normalize(clean).replace(/^(\.\.[/\\])+/, "");
  const exact = path.join(OUT_DIR, safePath);
  if (fs.existsSync(exact) && fs.statSync(exact).isFile()) return exact;

  const asDirIndex = path.join(OUT_DIR, safePath, "index.html");
  if (fs.existsSync(asDirIndex) && fs.statSync(asDirIndex).isFile()) return asDirIndex;

  const asHtml = path.join(OUT_DIR, `${safePath}.html`);
  if (fs.existsSync(asHtml) && fs.statSync(asHtml).isFile()) return asHtml;

  return path.join(OUT_DIR, "index.html");
}

const server = http.createServer((req, res) => {
  const filePath = resolveFile(req.url);
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=31536000, immutable",
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`[Lich Viet & Gia Le] Dang chay tai:`);
  console.log(`  - May tinh:   http://localhost:${PORT}`);
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal && !name.match(/VMware|VirtualBox|vEthernet/i)) {
        console.log(`  - Dien thoai: http://${net.address}:${PORT}  (cung Wi-Fi)`);
      }
    }
  }
});
