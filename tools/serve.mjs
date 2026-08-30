/* Yerel önizleme sunucusu — bağımlılık yok.

       node tools/serve.mjs        →  http://localhost:4173

   Neden gerekli: sayfalar varlıklara kök yol ile bağlanır (/assets/...).
   Bu, hostinge yüklendiğinde doğru çalışan biçimdir; ama dosyayı çift
   tıklayıp file:// ile açtığınızda kök yol bulunamaz. Bu küçük sunucu
   siteyi tıpkı gerçek hostingdeki gibi servis eder. */

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "site");
const PORT = Number(process.env.PORT) || 4173;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif",
};

createServer(async (req, res) => {
  try {
    const url = decodeURIComponent(req.url.split("?")[0]);
    let file = path.join(ROOT, url);
    // Dizin istendiyse index.html'e çevir
    if (!path.extname(file)) file = path.join(file, "index.html");
    // Kök dışına çıkışı engelle
    if (!file.startsWith(ROOT)) throw new Error("dışarı");

    await stat(file);
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    const notFound = await readFile(path.join(ROOT, "404.html")).catch(() => "404");
    res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    res.end(notFound);
  }
}).listen(PORT, () => console.log(`→ http://localhost:${PORT}`));
