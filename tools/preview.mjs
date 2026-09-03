/* ==================================================================
   Güven Peyzaj — tek dosyalık önizleme paketleyici

   site/ altındaki 46 sayfayı, fontları, sahneleri ve betiği tek bir
   HTML dosyasına gömer. Sonuç sunucu istemez: dosyayı bir tarayıcıda
   açmak ya da bir Artifact olarak yayımlamak yeter, bağlantılar
   çalışmaya devam eder.

   Yönlendirme hash üzerindendir (#/agaclar/); böylece yenilendiğinde
   sayfa kaybolmaz ve tarayıcının geri düğmesi çalışır.

   Kullanım: node tools/preview.mjs [çıktı.html]
   ================================================================== */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, extname } from "node:path";

const SITE = "site";
const out = process.argv[2] || "onizleme.html";

/* ---------- 1. Varlıkları veri URI'sine çevir ---------- */
const MIME = { ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };

const dataUri = (path) => {
  const buf = readFileSync(join(SITE, path));
  const mime = MIME[extname(path)] || "application/octet-stream";
  return `data:${mime};base64,${buf.toString("base64")}`;
};

const assets = new Map();
const collect = (dir) => {
  for (const e of readdirSync(join(SITE, dir))) {
    const rel = `${dir}/${e}`;
    if (statSync(join(SITE, rel)).isDirectory()) collect(rel);
    else if (MIME[extname(e)]) assets.set(`/${rel}`, dataUri(rel));
  }
};
collect("assets");

/* Uzun veri URI'lerini metinde geçen her yolun yerine koy.
   Uzun yollar önce gelmeli ki kısa olan uzununun içine girmesin. */
const paths = [...assets.keys()].sort((a, b) => b.length - a.length);
const inline = (text) => {
  for (const p of paths) text = text.split(p).join(assets.get(p));
  return text;
};

/* ---------- 2. Stil ---------- */
const css = inline(
  readFileSync(join(SITE, "assets/fonts.css"), "utf8") + "\n" +
  readFileSync(join(SITE, "assets/style.css"), "utf8")
);

/* ---------- 3. Betik: IIFE'yi yeniden çağrılabilir bir işleve çevir ----------
   Her gezinmede gövde değiştiği için dinleyicilerin yeni düğümlere
   yeniden bağlanması gerekiyor. */
let js = readFileSync(join(SITE, "assets/script.js"), "utf8");
const iifeHead = "(function () {";
const iifeTail = "})();";
if (!js.includes(iifeHead) || !js.trimEnd().endsWith(iifeTail)) {
  throw new Error("script.js beklenen IIFE biçiminde değil; paketleyici güncellenmeli.");
}
js = js.replace(iifeHead, "window.__guvenInit = function () {");
js = js.trimEnd().slice(0, -iifeTail.length) + "};";

/* ---------- 4. Sayfalar ---------- */
const pages = [];
const walk = (dir) => {
  for (const e of readdirSync(join(SITE, dir) || SITE)) {
    const rel = dir ? `${dir}/${e}` : e;
    if (statSync(join(SITE, rel)).isDirectory()) walk(rel);
    else if (e.endsWith(".html")) pages.push(rel);
  }
};
walk("");

const routeOf = (file) =>
  file === "404.html" ? "/404"
  : file === "index.html" ? "/"
  : "/" + file.replace(/index\.html$/, "");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const routes = pages.map((file) => {
  const html = readFileSync(join(SITE, file), "utf8");
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [, ""])[1];
  let body = (html.match(/<body>([\s\S]*?)<\/body>/) || [, ""])[1];
  body = body.replace(/<script src="\/assets\/script\.js"[^>]*><\/script>/g, "");
  return { route: routeOf(file), title, body: inline(body) };
});

const home = routes.find((r) => r.route === "/");
if (!home) throw new Error("site/index.html bulunamadı.");

/* ---------- 5. Tek dosyayı yaz ---------- */
const doc = `<title>Güven Peyzaj</title>
<meta name="description" content="Güven Peyzaj sitesinin tıklanabilir önizlemesi.">
<style>
${css}
/* Önizleme kabuğu — yayımlanan sitede karşılığı yok */
#app { display: contents; }
</style>

${routes.map((r) => `<template data-route="${esc(r.route)}" data-title="${esc(r.title)}">${r.body}</template>`).join("\n")}

<div id="app"></div>

<script>
document.documentElement.classList.add("js");
${js}
</script>
<script>
(function () {
  "use strict";
  var app = document.getElementById("app");
  var tpl = function (route) { return document.querySelector('template[data-route="' + route.replace(/"/g, '') + '"]'); };

  function render(route) {
    var t = tpl(route) || tpl("/404") || tpl("/");
    app.replaceChildren(t.content.cloneNode(true));
    document.title = t.dataset.title || "Güven Peyzaj";
    window.__guvenInit();
  }

  function routeFromHash() {
    var h = location.hash.slice(1);
    return h && h.charAt(0) === "/" ? h : "/";
  }

  // Site içi bağlantılar sayfayı yeniden yüklemeden gövdeyi değiştirir
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) !== "/") return;   // tel:, mailto:, #çapa ve dış bağlantılar dokunulmaz
    e.preventDefault();
    if (routeFromHash() === href) { window.scrollTo(0, 0); return; }
    location.hash = href;
  });

  window.addEventListener("hashchange", function () { render(routeFromHash()); window.scrollTo(0, 0); });
  render(routeFromHash());
})();
</script>
`;

writeFileSync(out, doc);
const kb = Math.round(Buffer.byteLength(doc) / 1024);
console.log(`✓ ${routes.length} sayfa tek dosyaya gömüldü → ${out} (${kb} KB)`);
