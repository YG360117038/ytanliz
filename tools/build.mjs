/* ==================================================================
   Güven Peyzaj — HTML üreticisi

   Bu betik ZORUNLU DEĞİLDİR. site/ klasöründeki HTML dosyaları düz
   HTML'dir; herhangi bir editörle açıp doğrudan düzenleyebilirsiniz.

   Betiğin tek amacı, aynı başlık ve altbilginin 33 sayfada elle
   güncellenmesini gerektirmemektir. İçeriği src/content/ içinden
   okur ve sayfaları yeniden yazar:

       node tools/build.mjs

   Kurulum gerektirmez; yalnızca Node.js 22+ ister.
   ================================================================== */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "tools/content");
const OUT = path.join(ROOT, "site");

/* projects.ts, "@/" takma yolunu kullanıyor; Node bunu çözemez.
   Geçici bir kopyada göreli yola çevirip içe aktarıyoruz. */
async function loadContent() {
  const tmp = path.join(ROOT, ".tmp-content");
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(tmp, { recursive: true });

  for (const file of fs.readdirSync(SRC)) {
    let code = fs.readFileSync(path.join(SRC, file), "utf8");
    code = code
      .replace(/from "@\/content\/([a-z-]+)"/g, 'from "./$1.ts"')
      .replace(/^import type .*$/gm, "");
    fs.writeFileSync(path.join(tmp, file), code);
  }

  const load = (name) => import(path.join(tmp, name) + `?v=${Date.now()}`);
  const content = {
    ...(await load("site.ts")),
    ...(await load("services.ts")),
    ...(await load("projects.ts")),
    ...(await load("regions.ts")),
    ...(await load("process.ts")),
    ...(await load("testimonials.ts")),
    ...(await load("faq.ts")),
    ...(await load("form.ts")),
    ...(await load("trees.ts")),
  };
  fs.rmSync(tmp, { recursive: true, force: true });
  return content;
}

const C = await loadContent();
const { site, navigation, primaryCta, services, projects, categories, regions,
        processSteps, testimonials, faqs, projectTypes, budgetRanges, timelines,
        trees, treeCategories, branches } = C;

/* ---------- yardımcılar ---------- */
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
           .replace(/"/g, "&quot;");

const num = (i) => String(i + 1).padStart(2, "0");
const scene = (name) => `/assets/scenes/${name}.svg`;

/* Gerçek fotoğraf varsa onu kullan, yoksa çizilmiş sahneye düş.

   Fotoğrafı site/assets/images/ klasörüne doğru isimle bırakmak
   yeterlidir; kodda değişiklik gerekmez. Uzantı esnektir. */
const PHOTO_DIR = path.join(OUT, "assets/images");
const EXT = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

function photoOr(sceneName, baseName) {
  for (const ext of EXT) {
    if (fs.existsSync(path.join(PHOTO_DIR, baseName + ext))) {
      return `/assets/images/${baseName}${ext}`;
    }
  }
  return scene(sceneName);
}

const sceneFor = (p) => photoOr(p.scene, p.slug);

const write = (rel, html) => {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html.replace(/\n{3,}/g, "\n\n"), "utf8");
};

/* Ağaç boy ölçek diyagramı.

   Fidan alan kişinin gerçekten merak ettiği şey "bu ağaç ne kadar
   büyür"dür — ve metre olarak yazmak bunu anlatmaz. 1,75 metrelik bir
   insan silüetinin yanına ölçekli çizilen ağaç, sayının yapamadığını
   tek bakışta yapar. Bu yüzden diyagram dekoratif değil, kataloğun
   asıl bilgi taşıyıcısıdır. */
function scaleDiagram(tree) {
  const PERSON = 1.75;
  const maxH = Math.max(tree.matureHeight, PERSON) * 1.12;
  const W = 420, H = 260, GROUND = H - 26;
  const px = (m) => (m / maxH) * (GROUND - 16);

  const th = px(tree.matureHeight);
  const tw = px(tree.matureSpread) * 0.85;
  const ph = px(PERSON);
  const treeX = 285, personX = 92;

  // Dikey formlar dar ve sivri, gölge ağaçları geniş taçlı çizilir.
  const narrow = tree.matureSpread / tree.matureHeight < 0.4;
  const trunkH = narrow ? th * 0.12 : th * 0.38;
  const canopy = narrow
    ? `<path d="M${treeX} ${GROUND - th}
         C ${treeX - tw / 2} ${GROUND - th * 0.66}, ${treeX - tw / 2} ${GROUND - th * 0.2}, ${treeX} ${GROUND - trunkH}
         C ${treeX + tw / 2} ${GROUND - th * 0.2}, ${treeX + tw / 2} ${GROUND - th * 0.66}, ${treeX} ${GROUND - th} Z"
         fill="currentColor" opacity="0.85"/>`
    : `<ellipse cx="${treeX}" cy="${GROUND - trunkH - (th - trunkH) * 0.52}"
         rx="${tw / 2}" ry="${(th - trunkH) * 0.54}" fill="currentColor" opacity="0.85"/>
       <ellipse cx="${treeX - tw * 0.24}" cy="${GROUND - trunkH - (th - trunkH) * 0.34}"
         rx="${tw * 0.3}" ry="${(th - trunkH) * 0.3}" fill="currentColor" opacity="0.85"/>
       <ellipse cx="${treeX + tw * 0.25}" cy="${GROUND - trunkH - (th - trunkH) * 0.36}"
         rx="${tw * 0.28}" ry="${(th - trunkH) * 0.28}" fill="currentColor" opacity="0.85"/>`;

  return `<svg class="scale-diagram" viewBox="0 0 ${W} ${H}" role="img"
     aria-label="${esc(tree.name)} olgun boyu yaklaşık ${tree.matureHeight} metre; 1,75 metrelik bir insana göre ölçekli çizim">
  <line x1="0" y1="${GROUND}" x2="${W}" y2="${GROUND}" class="ground"/>

  <!-- ölçü çizgisi -->
  <line x1="${treeX + tw / 2 + 26}" y1="${GROUND}" x2="${treeX + tw / 2 + 26}" y2="${GROUND - th}" class="measure"/>
  <line x1="${treeX + tw / 2 + 20}" y1="${GROUND - th}" x2="${treeX + tw / 2 + 32}" y2="${GROUND - th}" class="measure"/>
  <text x="${treeX + tw / 2 + 38}" y="${GROUND - th + 5}" class="measure-label">${tree.matureHeight} m</text>

  <!-- insan silüeti, 1,75 m -->
  <g class="person">
    <circle cx="${personX}" cy="${GROUND - ph + ph * 0.09}" r="${ph * 0.075}"/>
    <path d="M${personX} ${GROUND - ph + ph * 0.18}
             L${personX} ${GROUND - ph * 0.42}
             M${personX - ph * 0.11} ${GROUND - ph * 0.72} L${personX + ph * 0.11} ${GROUND - ph * 0.72}
             M${personX} ${GROUND - ph * 0.42} L${personX - ph * 0.1} ${GROUND}
             M${personX} ${GROUND - ph * 0.42} L${personX + ph * 0.1} ${GROUND}"/>
  </g>
  <text x="${personX}" y="${GROUND + 18}" class="person-label">1,75 m</text>

  <!-- ağaç -->
  <g class="tree">
    <rect x="${treeX - Math.max(2.5, tw * 0.035)}" y="${GROUND - trunkH}"
          width="${Math.max(5, tw * 0.07)}" height="${trunkH}" class="trunk"/>
    ${canopy}
  </g>
  <text x="${treeX}" y="${GROUND + 18}" class="person-label">olgun boy</text>
</svg>`;
}

/* ---------- ortak parçalar ---------- */
function head({ title, description, canonical, jsonld = [] }) {
  // Başlık marka adını zaten içeriyorsa tekrar eklenmez.
  const full = title.includes(site.name) ? title : `${title} — ${site.name}`;
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${site.url}${canonical}">
<meta name="theme-color" content="#1F2E23">

<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site.url}${canonical}">

<link rel="stylesheet" href="/assets/fonts.css">
<link rel="stylesheet" href="/assets/style.css">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<script>document.documentElement.classList.add("js")</script>
${jsonld.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>`;
}

function header(active, overlay) {
  const link = (item) => {
    const on = active.startsWith(item.href) && item.href !== "/";
    return `        <a href="${item.href}"${on ? ' aria-current="page"' : ""}>${esc(item.label)}</a>`;
  };
  return `<header class="site-header" data-overlay="${overlay}" data-solid="${overlay ? "false" : "true"}">
  <div class="wrap">
    <div class="site-header__inner">
      <a class="logo" href="/" aria-label="${esc(site.name)} — ana sayfa">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 22C12 22 12 14.5 12 11C12 6 16.5 2.5 21 2C21 2 21.5 9 17.5 12.5C15 14.7 12 15 12 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M12 22C12 22 12 17.5 10.5 15C8.5 11.5 4 11 3 11C3 11 3.5 16.5 7 18.5C9 19.6 12 19.5 12 19.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
        </svg>
        <span class="logo__name">Güven<span class="logo__sub">Peyzaj</span></span>
      </a>

      <nav class="site-nav" aria-label="Ana menü">
${navigation.map(link).join("\n")}
      </nav>

      <div style="display:flex;align-items:center;gap:.5rem">
        <a class="header-call" href="tel:${site.phoneHref}">
          <span class="header-call__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </span>
          <span class="header-call__text">
            <span class="header-call__label">Hemen arayın</span>
            <span class="header-call__num">${esc(site.phone)}</span>
          </span>
        </a>
        <a class="header-cta" href="${primaryCta.href}">${esc(primaryCta.labelShort)}</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobil-menu">
          <span class="visually-hidden">Menüyü aç</span>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M4 8h16"/><path d="M4 16h16"/>
          </svg>
        </button>
      </div>
    </div>
  </div>

  <div class="mobile-menu" id="mobil-menu" data-open="false">
    <nav aria-label="Mobil menü">
${navigation.map((i) => `      <a class="mobile-menu__link" href="${i.href}">${esc(i.label)}</a>`).join("\n")}
    </nav>
    <a class="btn btn--primary" style="margin-top:1.25rem" href="${primaryCta.href}">${esc(primaryCta.label)}</a>
    <a class="btn btn--outline" style="margin-top:.6rem" href="tel:${site.phoneHref}">${esc(site.phone)}</a>
  </div>
</header>`;
}

function ctaBand() {
  return `<section class="cta-band">
  <div class="wrap">
    <div class="cta-band__card" data-tone="dark">
      <div class="cta-band__scene"><img src="${photoOr("evening", "aksam")}" alt="" loading="lazy"></div>
      <div class="cta-band__veil"></div>
      <div class="cta-band__inner">
        <p class="eyebrow">Sonraki adım</p>
        <h2 class="cta-band__title">Ağaç mı alacaksınız, <span class="soft">bahçe mi yaptıracaksınız?</span></h2>
        <p>İkisi için de aynı numarayı arayın. Fidan soruyorsanız stok ve fiyatı hemen
          söyleriz; bahçe için araziyi birlikte gezip gerçekçi bir bütçe aralığı veririz.</p>
        <div class="cta-band__actions">
          <a class="btn btn--primary" href="${primaryCta.href}">${esc(primaryCta.label)}</a>
          <a class="btn btn--ghost" href="tel:${site.phoneHref}">${esc(site.phone)}</a>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

function footer() {
  const year = new Date().getFullYear();
  const hours = [
    ["Pazartesi – Cuma", "08.30 – 18.30"],
    ["Cumartesi", "09.00 – 17.00"],
    ["Pazar", "Kapalı"],
  ];
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <span class="logo">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 22C12 22 12 14.5 12 11C12 6 16.5 2.5 21 2C21 2 21.5 9 17.5 12.5C15 14.7 12 15 12 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="logo__name">Güven<span class="logo__sub">Peyzaj</span></span>
        </span>
        <p style="margin-top:1.25rem;max-width:22rem;font-size:.9375rem;color:var(--ink-soft)">${esc(site.shortDescription)}</p>
        <p class="footer-tagline">${esc(site.tagline)}</p>
        <div class="social">
${Object.entries(site.social).map(([k, v]) => `          <a href="${v}" target="_blank" rel="noopener noreferrer">${k}</a>`).join("\n")}
        </div>
      </div>

      <div>
        <h2>Hızlı bağlantılar</h2>
        <ul>
${navigation.map((i) => `          <li><a href="${i.href}">${esc(i.label)}</a></li>`).join("\n")}
        </ul>
      </div>

      <div>
        <h2>İletişim</h2>
        <address style="font-style:normal;font-size:.9375rem;color:var(--ink-soft)">
          <p><a href="tel:${site.phoneHref}">${esc(site.phone)}</a></p>
          <p style="margin-top:.7rem"><a href="mailto:${site.email}">${esc(site.email)}</a></p>
          <p style="margin-top:.7rem">${esc(site.address.street)}<br>${site.address.postalCode} ${esc(site.address.district)} / ${esc(site.address.city)}</p>
        </address>
      </div>

      <div>
        <h2>Çalışma saatleri</h2>
        <dl class="hours">
${hours.map(([d, t]) => `          <div><dt>${esc(d)}</dt><dd${t === "Kapalı" ? ' class="closed"' : ""}>${esc(t)}</dd></div>`).join("\n")}
        </dl>
        <p class="meta" style="margin-top:1rem">Fidanlık ziyareti için önceden arayın.</p>
      </div>
    </div>

    <div class="footer-block">
      <h2 class="eyebrow">${esc(site.address.city)} hizmet bölgeleri</h2>
      <ul class="footer-regions">
${regions.map((r) => `        <li><a href="/bolgeler/${r.slug}/">${esc(r.name)}</a></li>`).join("\n")}
      </ul>
    </div>

    <div class="footer-bottom">
      <p>© ${year} ${esc(site.legalName)}. Tüm hakları saklıdır.</p>
      <p><a href="/gizlilik/">Gizlilik ve KVKK Aydınlatma Metni</a></p>
    </div>
  </div>
</footer>`;
}

function page({ title, description, canonical, jsonld, body, overlay = false }) {
  return `${head({ title, description, canonical, jsonld })}
<body>
<a class="skip-link" href="#icerik">İçeriğe geç</a>
${header(canonical, overlay)}
<main id="icerik">
${body}
</main>
${footer()}
<script src="/assets/script.js" defer></script>
</body>
</html>
`;
}

function pageHero({ eyebrow, title, description, crumbs }) {
  return `<section class="page-hero">
  <div class="wrap">
    <div class="page-hero__card" data-tone="dark">
      <nav class="crumbs" aria-label="Kırıntı navigasyonu">
${crumbs.map((c, i) => {
  const last = i === crumbs.length - 1;
  const sep = i > 0 ? `        <span aria-hidden="true">›</span>\n` : "";
  return sep + (last
    ? `        <span aria-current="page">${esc(c.name)}</span>`
    : `        <a href="${c.href}">${esc(c.name)}</a>`);
}).join("\n")}
      </nav>
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
      <h1>${esc(title)}</h1>
      ${description ? `<p class="lead">${esc(description)}</p>` : ""}
    </div>
  </div>
</section>`;
}

/* ---------- yapısal veri ---------- */
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LandscapingBusiness",
  "@id": `${site.url}/#studyo`,
  name: site.name,
  legalName: site.legalName,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  foundingDate: String(site.foundedYear),
  priceRange: "$$$",
  geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.district,
    addressRegion: site.address.city,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: site.serviceAreas.map((a) => ({ "@type": "Place", name: `${a}, ${site.address.city}` })),
  serviceArea: {
    "@type": "GeoCircle",
    geoMidpoint: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    geoRadius: "80000",
  },
  sameAs: Object.values(site.social),
};

const crumbList = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.href}`,
  })),
});

/* ================== ANA SAYFA ================== */
const featured = projects.filter((p) => p.featured);

const heroThumbs = ["terrace", "rooftop", "pool"];

const home = `<section class="hero">
  <div class="wrap">
    <div class="hero__card">
      <div class="hero__scene"><img src="${photoOr("hero", "hero")}" alt="Altın saatte, teraslanmış ve olgun ağaçlarla düzenlenmiş geniş villa bahçesi"></div>
      <div class="hero__scrim"></div>

      <div class="hero__body">
        <span class="rating hero__rating">
          <span class="rating__stars" aria-hidden="true">
${[0,1,2,3,4].map(() => `            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.8.8-5 4.7 1.3 6.7L12 17.3 6 20.5l1.3-6.7-5-4.7 6.8-.8z"/></svg>`).join("\n")}
          </span>
          <span>${site.foundedYear}'ten beri Hatay'da · ${trees.length}+ tür fidanlık</span>
        </span>

        <h1 class="hero__title">Ağacı biz yetiştiriyoruz, <span class="soft">bahçeyi mimarımız kurar</span></h1>

        <p>Fidanlığımızda yetişen ağaç, projeyi çizen mimarın sahaya götürdüğü ağaçtır.
          &ldquo;Bulunamadı, muadili dikildi&rdquo; diye bir cümle kurmayız.</p>

        <div class="hero__actions">
          <a class="btn btn--primary" href="/agaclar/">Ağaç kataloğunu görün</a>
          <a class="btn btn--light" href="${primaryCta.href}">${esc(primaryCta.labelShort)}</a>
        </div>
      </div>

      <div class="hero__foot">
        <div class="proof">
          <span class="proof__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </span>
          <span class="proof__text"><b>2 yıl bitki garantisi</b>Bakım talimatına uyulduğu sürece</span>
        </div>

        <div class="hero__thumbs">
${heroThumbs.map((name) => {
  const project = projects.find((p) => p.scene === name);
  return `          <a href="/projeler/${project.slug}/" aria-label="${esc(project.title)}">
            <img src="${sceneFor(project)}" alt="" loading="lazy">
          </a>`;
}).join("\n")}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="fork">
  <div class="wrap">
    <p class="eyebrow fork__lead">İki iş yapıyoruz — hangisi için geldiniz?</p>
    <div class="fork__grid">
      <a class="fork__card fork__card--nursery" href="${branches[0].href}">
        <div class="fork__art" aria-hidden="true">
${scaleDiagram(trees.find((t) => t.slug === "zeytin"))}
        </div>
        <div class="fork__body">
          <p class="eyebrow">${esc(branches[0].eyebrow)}</p>
          <h2 class="fork__title">${esc(branches[0].title)}</h2>
          <p>${esc(branches[0].body)}</p>
          <span class="text-link"><span>${esc(branches[0].action)}</span><span class="arrow" aria-hidden="true">→</span></span>
        </div>
      </a>

      <a class="fork__card fork__card--studio" href="${branches[1].href}">
        <div class="fork__art" aria-hidden="true">
          <img src="${photoOr("terrace", "yamac-villa-bahcesi")}" alt="">
        </div>
        <div class="fork__body">
          <p class="eyebrow">${esc(branches[1].eyebrow)}</p>
          <h2 class="fork__title">${esc(branches[1].title)}</h2>
          <p>${esc(branches[1].body)}</p>
          <span class="text-link"><span>${esc(branches[1].action)}</span><span class="arrow" aria-hidden="true">→</span></span>
        </div>
      </a>
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="wrap">
    <div class="section-head">
      <div class="section-head__text">
        <p class="eyebrow">Fidanlık</p>
        <h2 class="section-title">Kendi yetiştirdiğimiz <span class="soft">ağaçlarla</span></h2>
      </div>
      <p class="section-head__note">Her tür için olgun boyu 1,75 metrelik bir insana göre
        ölçekli çizdik. Bir ağacın on yıl sonra ne kadar yer kaplayacağını metre olarak
        okumak zordur; görmek kolaydır.</p>
    </div>

    <ul class="tree-grid tree-grid--home">
${trees.filter((t) => ["zeytin", "defne", "servi", "nar", "keciboynuzu", "portakal"].includes(t.slug))
  .map((t) => `      <li class="tree-card reveal">
        <a href="/agaclar/${t.slug}/">
          <div class="tree-card__figure">${scaleDiagram(t)}</div>
          <div class="tree-card__body">
            <div class="tree-card__head"><h3>${esc(t.name)}</h3><span class="meta tnum">${t.matureHeight} m</span></div>
            <p class="botanical">${esc(t.botanical)}</p>
            <p class="tree-card__summary">${esc(t.summary)}</p>
          </div>
        </a>
      </li>`).join("\n")}
    </ul>

    <p style="margin-top:2.5rem">
      <a class="text-link" href="/agaclar/"><span>Kataloğun tamamı — ${trees.length} tür</span><span class="arrow" aria-hidden="true">→</span></a>
    </p>
  </div>
</section>

<section class="section section--paper">
  <div class="wrap">
    <div class="section-head">
      <div class="section-head__text">
        <p class="eyebrow">Hizmetler</p>
        <h2 class="section-title">Tasarımdan bakıma, <span class="soft">tek sözleşme</span></h2>
      </div>
      <p class="section-head__note">Peyzajda en sık görülen sorun tasarım ile uygulamanın
        farklı ellerde olmasıdır: çizimdeki kot tutmaz, bitki türü benzeriyle değiştirilir,
        drenaj atlanır. Zinciri kısa tutuyoruz.</p>
    </div>

    <ol>
${services.map((s, i) => `      <li class="reveal">
        <a class="row" href="/hizmetler/${s.slug}/">
          <span class="num">${num(i)}</span>
          <h3 class="row__title">${esc(s.title)}</h3>
          <p class="row__summary">${esc(s.summary)}</p>
          <span class="row__aside">${esc(s.duration)} <span class="arrow" aria-hidden="true">→</span></span>
        </a>
      </li>`).join("\n")}
    </ol>

    <p style="margin-top:2.5rem">
      <a class="text-link" href="/hizmetler/"><span>Tüm hizmetleri inceleyin</span><span class="arrow" aria-hidden="true">→</span></a>
    </p>
  </div>
</section>

<section class="feature">
  <div class="wrap">
    <div class="feature__grid">
      <div class="feature__media reveal">
        <figure><img src="${photoOr("material", "malzeme")}" alt="Andezit taş ile ısıl işlem görmüş ahşabın birleşim detayı, aralarında ince yosun bandı" loading="lazy"></figure>
      </div>
      <div class="feature__panel reveal">
        <p class="eyebrow">Neden bu isim</p>
        <h2 class="feature__title">Bir bahçe, <span class="soft">güven işidir</span></h2>
        <div class="feature__text">
          <p>Peyzaj, çoğu ev sahibinin hayatında yalnızca bir kez vereceği bir karardır.
            Görmediğiniz bir şeyin parasını, bitmesi aylar sürecek bir iş için, size ancak
            sonunda ne olduğunu gösterecek bir ekibe ödersiniz.</p>
          <p>Bu yüzden bu işte satılan asıl şey tasarım değil,
            <strong>söylenenin yapılacağına duyulan güvendir.</strong> Adımızı taşıyan iddia
            budur — ve iddia edilerek değil, ancak yazıya dökülerek kanıtlanır.</p>
        </div>
        <ul class="claims">
          <li><span class="num">01</span><div><b>Bütçe baştan yazılır</b><span class="body">Metraj ve kalem bazında tablo verilir. Sonradan kalem eklenmez.</span></div></li>
          <li><span class="num">02</span><div><b>Bitki listesi türle belirtilir</b><span class="body">Projede yazan tür dikilir; muadili ancak yazılı onayınızla değişir.</span></div></li>
          <li><span class="num">03</span><div><b>İki yıl bitki garantisi</b><span class="body">Bakım talimatına uyulduğu sürece kaybedilen bitki yenilenir.</span></div></li>
        </ul>
        <p style="margin-top:2.25rem">
          <a class="text-link" href="/hakkimizda/"><span>Stüdyoyu tanıyın</span><span class="arrow" aria-hidden="true">→</span></a>
        </p>
      </div>
    </div>
  </div>
</section>

<section class="section" style="background:var(--forest-950)" data-tone="dark">
  <div class="wrap">
    <div class="section-head">
      <div class="section-head__text">
        <p class="eyebrow">Seçili işler</p>
        <h2 class="section-title">Seçili <span class="soft">projeler</span></h2>
      </div>
      <a class="text-link" href="/projeler/"><span>Tüm projeler (${projects.length})</span><span class="arrow" aria-hidden="true">→</span></a>
    </div>

    <div class="index" data-index>
      <ol>
${featured.map((p, i) => `        <li>
          <a class="index__row" href="/projeler/${p.slug}/" data-scene-src="${sceneFor(p)}">
            <span class="num">${num(i)}</span>
            <span class="index__title">${esc(p.title)}</span>
            <span class="index__meta">
              <span>${esc(p.category)}</span><span class="sep" aria-hidden="true">·</span>
              <span>${esc(p.location)}</span><span class="sep" aria-hidden="true">·</span>
              <span class="tnum">${p.year}</span>
            </span>
            <span class="index__thumb"><img src="${sceneFor(p)}" alt="${esc(p.imageAlt)}" loading="lazy"></span>
          </a>
        </li>`).join("\n")}
      </ol>
      <div class="index__preview" aria-hidden="true"><figure><img src="${sceneFor(featured[0])}" alt=""></figure></div>
    </div>
  </div>
</section>

<section class="section section--forest" data-tone="dark">
  <div class="wrap">
    <div class="process">
      <div>
        <div class="process__sticky">
          <p class="eyebrow">Süreç</p>
          <h2 class="section-title">Nasıl çalıştığımızı <span class="soft">baştan bilirsiniz</span></h2>
          <p class="lead">Belirsizlik, yüksek bütçeli bir işte en pahalı kalemdir. Beş adımın
            her birinin ne kadar sürdüğünü ve sonunda elinize ne geçeceğini önceden yazıyoruz.</p>
          <p style="margin-top:2.5rem">
            <a class="text-link" href="/surec/"><span>Süreci ayrıntılı okuyun</span><span class="arrow" aria-hidden="true">→</span></a>
          </p>
          <figure style="margin:3.5rem 0 0;aspect-ratio:3/2;overflow:hidden">
            <img src="${photoOr("studio", "studyo")}" alt="Bahçede teknik çizim, ölçek cetveli ve malzeme numuneleri" loading="lazy" style="width:100%;height:100%;object-fit:cover">
          </figure>
        </div>
      </div>
      <ol>
${processSteps.map((s) => `        <li class="step reveal">
          <span class="num">${s.number}</span>
          <div>
            <div class="step__head">
              <h3 class="step__title">${esc(s.title)}</h3>
              <span class="step__time">${esc(s.duration)}</span>
            </div>
            <p class="step__body">${esc(s.description)}</p>
            <p class="step__out"><b>Elinize geçen:</b> ${esc(s.output)}</p>
          </div>
        </li>`).join("\n")}
      </ol>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="wrap">
    <p class="eyebrow">Referanslar</p>
    <h2 class="section-title">Müşterilerimizin <span class="soft">anlattığı</span></h2>
    <p class="lead">Aşağıdaki yorumlar övgü değil, gözlem içerir — bir bahçenin nasıl
      kurgulandığını en iyi, o bahçede yaşayan anlatır.</p>

    <div class="quotes">
${testimonials.map((t) => `      <figure class="quote reveal">
        <span class="quote__mark" aria-hidden="true">&ldquo;</span>
        <blockquote><p>${esc(t.quote)}</p></blockquote>
        <figcaption><b>${esc(t.author)}</b><span class="meta">${esc(t.role)} · ${esc(t.project)}</span></figcaption>
      </figure>`).join("\n")}
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="wrap">
    <div class="faq">
      <div>
        <div class="process__sticky">
          <p class="eyebrow">Sık sorulanlar</p>
          <h2 class="section-title">Sık sorulan <span class="soft">sorular</span></h2>
          <p class="lead">Fiyat sorusundan kaçmıyoruz. Bir işin bütçesini baştan konuşmak,
            ilerleyen aşamada iki tarafın da vaktini korur.</p>
        </div>
      </div>
      <div>
${faqs.map((f) => `        <details>
          <summary>
            <h3>${esc(f.question)}</h3>
            <span class="plus" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
            </span>
          </summary>
          <p>${esc(f.answer)}</p>
        </details>`).join("\n")}
      </div>
    </div>
  </div>
</section>

${ctaBand()}`;

write("index.html", page({
  title: `${site.name} — Hatay Fidanlık ve Peyzaj Mimarlığı`,
  description: site.description,
  canonical: "/",
  overlay: true,
  jsonld: [localBusiness, {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question", name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }],
  body: home,
}));

/* ================== HİZMETLER ================== */
write("hizmetler/index.html", page({
  title: "Hizmetler",
  description: "Peyzaj tasarımı ve projelendirme, bahçe uygulaması, otomatik sulama, çatı bahçeleri, rulo çim, dikey bahçe ve yıllık bakım sözleşmeleri.",
  canonical: "/hizmetler/",
  jsonld: [crumbList([{ name: "Ana sayfa", href: "/" }, { name: "Hizmetler", href: "/hizmetler/" }])],
  body: `${pageHero({
    eyebrow: "Hizmetler",
    title: "Tasarımdan bakıma, tek sorumluluk",
    description: `${services.length} hizmet başlığının tamamını aynı ekip yürütür. Yalnızca tasarım almak da mümkündür; bu durumda projeyi başka bir ekibin eksiksiz uygulayabileceği detayda teslim ederiz.`,
    crumbs: [{ name: "Ana sayfa", href: "/" }, { name: "Hizmetler", href: "/hizmetler/" }],
  })}

<section class="section section--paper">
  <div class="wrap">
    <ol>
${services.map((s, i) => `      <li class="reveal">
        <a class="row" href="/hizmetler/${s.slug}/">
          <span class="num">${num(i)}</span>
          <h2 class="row__title">${esc(s.title)}</h2>
          <p class="row__summary">${esc(s.summary)}</p>
          <span class="row__aside">${esc(s.duration)} <span class="arrow" aria-hidden="true">→</span></span>
        </a>
      </li>`).join("\n")}
    </ol>
  </div>
</section>

${ctaBand()}`,
}));

for (const s of services) {
  const others = services.filter((o) => o.slug !== s.slug);
  const crumbs = [
    { name: "Ana sayfa", href: "/" },
    { name: "Hizmetler", href: "/hizmetler/" },
    { name: s.title, href: `/hizmetler/${s.slug}/` },
  ];
  write(`hizmetler/${s.slug}/index.html`, page({
    title: s.title,
    description: s.summary,
    canonical: `/hizmetler/${s.slug}/`,
    jsonld: [crumbList(crumbs), {
      "@context": "https://schema.org", "@type": "Service",
      name: s.title, description: s.summary,
      serviceType: "Peyzaj mimarlığı ve bahçe uygulaması",
      provider: { "@id": `${site.url}/#studyo` },
      areaServed: { "@type": "AdministrativeArea", name: site.address.city },
      url: `${site.url}/hizmetler/${s.slug}/`,
    }],
    body: `${pageHero({ eyebrow: "Hizmet", title: s.title, description: s.summary, crumbs })}

<section class="section section--paper">
  <div class="wrap">
    <div class="split">
      <div>
        <p class="prose-block" style="font-size:1.375rem;color:var(--ink)">${esc(s.intro)}</p>
        <div class="prose-block">
          <h2 class="section-title" style="font-size:1.875rem">Kapsam</h2>
          <ul class="checklist" style="margin-top:1.5rem">
${s.deliverables.map((d) => `            <li><span class="dash" aria-hidden="true"></span><span>${esc(d)}</span></li>`).join("\n")}
          </ul>
        </div>
      </div>

      <aside>
        <div class="sticky-card" style="background:var(--sand-200);padding:2.75rem">
          <h2 class="eyebrow">Künye</h2>
          <dl>
            <dt class="meta" style="text-transform:uppercase;letter-spacing:0.14em;font-size:0.8125rem">Tipik süre</dt>
            <dd style="margin:0.5rem 0 0;font-family:var(--font-display);font-size:1.5rem;color:var(--forest-900)">${esc(s.duration)}</dd>
            <dt class="meta" style="margin-top:1.75rem;padding-top:1.75rem;border-top:1px solid rgb(31 46 35 / 0.12);text-transform:uppercase;letter-spacing:0.14em;font-size:0.8125rem">Kimler için uygun</dt>
            <dd style="margin:0.75rem 0 0;color:var(--ink-soft)">${esc(s.suitedFor)}</dd>
          </dl>
          <a class="btn btn--primary" style="width:100%;margin-top:2.25rem" href="${primaryCta.href}">Bu hizmet için görüşme planlayın</a>
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="wrap">
    <h2 class="section-title" style="font-size:1.875rem">Diğer hizmetler</h2>
    <ul class="pill-list">
${others.map((o) => `      <li><a class="pill" href="/hizmetler/${o.slug}/">${esc(o.title)}</a></li>`).join("\n")}
    </ul>
  </div>
</section>

${ctaBand()}`,
  }));
}

/* ================== PROJELER ================== */
write("projeler/index.html", page({
  title: "Projeler",
  description: "Villa bahçeleri, çatı terasları, site ortak alanları ve havuz çevresi projelerimiz. Her proje; karşılaşılan sorun, verilen karar ve kullanılan malzemeyle birlikte anlatılıyor.",
  canonical: "/projeler/",
  jsonld: [crumbList([{ name: "Ana sayfa", href: "/" }, { name: "Projeler", href: "/projeler/" }])],
  body: `${pageHero({
    eyebrow: "Projeler",
    title: "Her bahçenin bir problemi vardır",
    description: "Aşağıdaki projelerin hiçbiri boş arazide başlamadı. Eğim, drenaj, rüzgâr, gölge ya da yük sınırı — her birinin çözülmesi gereken somut bir kısıtı vardı. Anlattığımız şey o kısıt ve verdiğimiz karardır.",
    crumbs: [{ name: "Ana sayfa", href: "/" }, { name: "Projeler", href: "/projeler/" }],
  })}

<section class="section section--paper">
  <div class="wrap">
    <div class="filters" data-filters role="group" aria-label="Projeleri kategoriye göre filtrele">
      <button class="filter" type="button" data-filter="*" aria-pressed="true">Tümü</button>
${categories.filter((c) => projects.some((p) => p.category === c))
  .map((c) => `      <button class="filter" type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("\n")}
    </div>
    <p class="meta" style="margin-top:1.75rem" data-count aria-live="polite">${projects.length} proje gösteriliyor</p>

    <div class="card-grid">
${projects.map((p) => `      <a class="card reveal" href="/projeler/${p.slug}/" data-category="${esc(p.category)}">
        <figure>
          <img src="${sceneFor(p)}" alt="${esc(p.imageAlt)}" loading="lazy">
          <span class="card__tag">${esc(p.category)}</span>
        </figure>
        <div class="card__head">
          <h2>${esc(p.title)}</h2>
          <span class="meta tnum">${p.year}</span>
        </div>
        <p class="meta" style="margin-top:0.375rem">${esc(p.location)} · ${esc(p.facts[0].value)}</p>
        <p class="card__summary">${esc(p.summary)}</p>
      </a>`).join("\n")}
    </div>
  </div>
</section>

${ctaBand()}`,
}));

for (const p of projects) {
  const related = projects.filter((o) => o.slug !== p.slug).slice(0, 2);
  const crumbs = [
    { name: "Ana sayfa", href: "/" },
    { name: "Projeler", href: "/projeler/" },
    { name: p.title, href: `/projeler/${p.slug}/` },
  ];
  write(`projeler/${p.slug}/index.html`, page({
    title: `${p.title} — ${p.location}`,
    description: p.summary,
    canonical: `/projeler/${p.slug}/`,
    jsonld: [crumbList(crumbs)],
    body: `<section style="background:var(--forest-950);padding-top:6.5rem">
  <figure style="margin:0;aspect-ratio:21/9">
    <img src="${sceneFor(p)}" alt="${esc(p.imageAlt)}" style="width:100%;height:100%;object-fit:cover">
  </figure>
</section>

<section class="page-hero" style="padding-top:4rem" data-tone="dark">
  <div class="wrap">
    <nav class="crumbs" aria-label="Kırıntı navigasyonu">
      <a href="/">Ana sayfa</a><span class="sep" aria-hidden="true">/</span>
      <a href="/projeler/">Projeler</a><span class="sep" aria-hidden="true">/</span>
      <span aria-current="page">${esc(p.title)}</span>
    </nav>
    <p class="eyebrow">${esc(p.category)}</p>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.summary)}</p>

    <dl class="facts">
      <div><dt>Konum</dt><dd>${esc(p.location)}</dd></div>
${p.facts.map((f) => `      <div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("\n")}
    </dl>
  </div>
</section>

<section class="section section--paper">
  <div class="wrap">
    <div class="split">
      <div>
${[["Kısıt", p.challenge], ["Karar", p.solution], ["Sonuç", p.outcome]].map(([h, b]) =>
`        <div class="prose-block reveal">
          <h2 class="eyebrow">${h}</h2>
          <p>${esc(b)}</p>
        </div>`).join("\n")}
      </div>

      <aside>
        <div class="sticky-card">
          <div style="background:var(--sand-200);padding:2.75rem">
            <h2 class="eyebrow">Malzeme</h2>
            <ul class="materials">
${p.materials.map((m) => `              <li style="display:flex;gap:0.875rem;padding-block:0.4rem;font-size:0.9375rem;color:var(--ink-soft)"><span class="dash" style="flex:none;width:1.25rem;height:1px;margin-top:0.7rem;background:var(--brass-500)"></span>${esc(m)}</li>`).join("\n")}
            </ul>
          </div>
          <div class="spec" data-tone="dark" style="margin-top:1px">
            <h2 class="eyebrow">Bitki paleti</h2>
            <ul class="plants">
${p.plants.map((pl) => `              <li style="padding-block:0.4rem">${esc(pl)}</li>`).join("\n")}
            </ul>
            <p class="footnote">Projede yazan tür dikilir. Muadili ancak yazılı onayınızla değiştirilir.</p>
          </div>
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="wrap">
    <div class="section-head" style="border:0;padding-bottom:0">
      <h2 class="section-title" style="font-size:1.875rem">Diğer projeler</h2>
      <a class="text-link" href="/projeler/"><span>Tümünü görün</span><span class="arrow" aria-hidden="true">→</span></a>
    </div>
    <div class="card-grid">
${related.map((r) => `      <a class="card" href="/projeler/${r.slug}/">
        <figure><img src="${sceneFor(r)}" alt="${esc(r.imageAlt)}" loading="lazy"><span class="card__tag">${esc(r.category)}</span></figure>
        <div class="card__head"><h3>${esc(r.title)}</h3><span class="meta tnum">${r.year}</span></div>
        <p class="card__summary">${esc(r.summary)}</p>
      </a>`).join("\n")}
    </div>
  </div>
</section>

${ctaBand()}`,
  }));
}

/* ================== BÖLGELER ================== */
write("bolgeler/index.html", page({
  title: "Hizmet Bölgeleri — Hatay",
  description: "Antakya, Defne, İskenderun, Arsuz, Belen, Samandağ, Kırıkhan, Reyhanlı ve Dörtyol çevresinde peyzaj tasarımı ve uygulaması. Her ilçenin toprağı, rüzgârı ve iklimi farklı çözüm ister.",
  canonical: "/bolgeler/",
  jsonld: [crumbList([{ name: "Ana sayfa", href: "/" }, { name: "Bölgeler", href: "/bolgeler/" }])],
  body: `${pageHero({
    eyebrow: "Hizmet bölgeleri",
    title: "Hatay'ın her ilçesi farklı bir bahçe ister",
    description: "Amik ovasının ağır killi toprağıyla Samandağ'ın kumlu kıyı toprağı aynı bahçeyi kaldırmaz. İskenderun'da tuz, Belen'de rüzgâr, Reyhanlı'da kuraklık belirleyicidir. Aşağıda çalıştığımız ilçeleri ve her birinde neyin belirleyici olduğunu bulacaksınız.",
    crumbs: [{ name: "Ana sayfa", href: "/" }, { name: "Bölgeler", href: "/bolgeler/" }],
  })}

<section class="section section--paper">
  <div class="wrap">
    <ol>
${regions.map((r, i) => `      <li class="reveal">
        <a class="row" href="/bolgeler/${r.slug}/">
          <span class="num">${num(i)}</span>
          <h2 class="row__title">${esc(r.name)}</h2>
          <p class="row__summary">${esc(r.conditions[0].detail)}</p>
          <span class="row__aside"><span class="arrow" aria-hidden="true">→</span></span>
        </a>
      </li>`).join("\n")}
    </ol>

    <p style="margin-top:3rem;max-width:44rem;font-size:0.9375rem;color:var(--ink-soft)">
      Listede olmayan bir ilçeden yazıyorsanız yine de arayın: ${esc(site.address.city)}
      genelinde çalışıyoruz, yalnızca saha ziyaretlerinin sıklığını baştan planlamamız gerekiyor.
    </p>
  </div>
</section>

${ctaBand()}`,
}));

for (const r of regions) {
  const others = regions.filter((o) => o.slug !== r.slug);
  const crumbs = [
    { name: "Ana sayfa", href: "/" },
    { name: "Bölgeler", href: "/bolgeler/" },
    { name: r.name, href: `/bolgeler/${r.slug}/` },
  ];
  write(`bolgeler/${r.slug}/index.html`, page({
    title: r.title,
    description: r.metaDescription,
    canonical: `/bolgeler/${r.slug}/`,
    jsonld: [crumbList(crumbs), {
      "@context": "https://schema.org", "@type": "Service",
      "@id": `${site.url}/bolgeler/${r.slug}/#hizmet`,
      name: r.title, description: r.metaDescription,
      serviceType: "Peyzaj mimarlığı ve bahçe uygulaması",
      provider: { "@id": `${site.url}/#studyo` },
      areaServed: { "@type": "AdministrativeArea", name: `${r.name}, ${site.address.city}` },
      url: `${site.url}/bolgeler/${r.slug}/`,
    }],
    body: `${pageHero({
      eyebrow: `${site.address.city} · Hizmet bölgesi`,
      title: r.title, description: r.intro, crumbs,
    })}

<section class="section section--paper">
  <div class="wrap">
    <p class="eyebrow">${esc(r.name)}'da neyi hesaba katıyoruz</p>
    <dl class="tiles">
${r.conditions.map((c, i) => `      <div class="tile reveal">
        <dt><span class="num">${num(i)}</span><span class="label">${esc(c.label)}</span></dt>
        <dd>${esc(c.detail)}</dd>
      </div>`).join("\n")}
    </dl>

    <div class="note reveal">
      <p class="eyebrow">Sahadan not</p>
      <p>${esc(r.note)}</p>
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="wrap">
    <div class="split">
      <div>
        <h2 class="section-title" style="font-size:2rem">${esc(r.name)}'da en sık yaptığımız işler</h2>
        <ol style="margin-top:2.25rem">
${r.typicalWork.map((w, i) => `          <li style="display:flex;gap:1.25rem;padding-block:1.25rem;border-bottom:1px solid rgb(31 46 35 / 0.12)"><span class="num">${num(i)}</span><span>${esc(w)}</span></li>`).join("\n")}
        </ol>

        <p class="eyebrow" style="margin-top:2.5rem;margin-bottom:0">İlgili hizmetler</p>
        <ul class="pill-list">
${services.slice(0, 4).map((s) => `          <li><a class="pill" href="/hizmetler/${s.slug}/">${esc(s.title)}</a></li>`).join("\n")}
        </ul>
      </div>

      <aside>
        <div class="spec sticky-card" data-tone="dark">
          <h2 class="eyebrow">${esc(r.name)} koşullarında tutunan türler</h2>
          <ul class="plants">
${r.plants.map((p) => `            <li style="padding-block:0.4rem">${esc(p)}</li>`).join("\n")}
          </ul>
          <p class="footnote">Bu liste bölgenin genel koşullarına göredir. Nihai palet,
            her parselin kendi toprak analizi ve güneşlenme etüdünden sonra belirlenir.</p>
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="wrap">
    <h2 class="section-title" style="font-size:1.875rem">Diğer hizmet bölgeleri</h2>
    <ul class="pill-list">
${others.map((o) => `      <li><a class="pill" href="/bolgeler/${o.slug}/">${esc(o.name)}</a></li>`).join("\n")}
    </ul>
  </div>
</section>

${ctaBand()}`,
  }));
}

/* ================== SÜREÇ ================== */
write("surec/index.html", page({
  title: "Süreç",
  description: "Keşiften teslime beş adım: her adımın süresi ve sonunda elinize geçen belge önceden yazılıdır.",
  canonical: "/surec/",
  jsonld: [crumbList([{ name: "Ana sayfa", href: "/" }, { name: "Süreç", href: "/surec/" }])],
  body: `${pageHero({
    eyebrow: "Süreç", title: "Beş adım, baştan yazılı",
    description: "Peyzajda müşteriyi en çok yoran şey işin kendisi değil, ne zaman ne olacağını bilmemektir. Aşağıdaki beş adımın her birinin süresini ve çıktısını sözleşmeden önce paylaşıyoruz.",
    crumbs: [{ name: "Ana sayfa", href: "/" }, { name: "Süreç", href: "/surec/" }],
  })}

<section class="section section--paper">
  <div class="wrap">
    <ol>
${processSteps.map((s) => `      <li class="step reveal">
        <span class="num" style="font-size:2.5rem">${s.number}</span>
        <div>
          <div class="step__head">
            <h2 class="step__title" style="font-size:1.875rem">${esc(s.title)}</h2>
            <span class="step__time">${esc(s.duration)}</span>
          </div>
          <p class="step__body">${esc(s.description)}</p>
          <p class="step__out" style="display:inline-block;margin-top:1.5rem;padding:0.75rem 1.25rem;background:var(--sand-200)"><b>Elinize geçen:</b> ${esc(s.output)}</p>
        </div>
      </li>`).join("\n")}
    </ol>
  </div>
</section>

<section class="section section--sand">
  <div class="wrap">
    <div class="split--wide split">
      <div>
        <p class="eyebrow">Neden bu kadar ayrıntı</p>
        <h2 class="section-title">Teslim günü, bir bahçenin en zayıf hâlidir</h2>
        <p class="lead">Diğer yapı işlerinde teslim en iyi andır; peyzajda değil. Yeni dikilmiş
          bir bahçe daha kök salmamıştır. Doğru kurgulanmış bir bahçe üçüncü yılında olgunlaşır,
          bakımsız bırakılan ise iki yılda tanınmaz hâle gelir. Bu yüzden işi teslimde değil,
          yıllar içinde ölçüyoruz.</p>
      </div>
      <figure style="margin:0;aspect-ratio:3/2;overflow:hidden">
        <img src="${photoOr("studio", "studyo")}" alt="Bahçede teknik çizim, ölçek cetveli ve malzeme numuneleri" loading="lazy" style="width:100%;height:100%;object-fit:cover">
      </figure>
    </div>
  </div>
</section>

${ctaBand()}`,
}));

/* ================== STÜDYO ================== */
const principles = [
  ["Söylediğimizi yazarız", "Bitki türü, malzeme, süre ve bütçe sözleşmeye girer. Sahada bir değişiklik gerekiyorsa, yapılmadan önce yazılı onayınıza sunulur."],
  ["Taşeron zinciri kurmayız", "Uygulama ekibimiz sabittir ve stüdyoya bağlıdır. Projeyi çizen mimar sahada da bulunur; karar zinciri kısadır."],
  ["Olgun ağacı korumaya çalışırız", "Bir bahçenin satın alınamayan tek varlığı zamandır. Mevcut ağacı kesmek son seçenektir; çoğu projede kurgu ağacın etrafında kurulur."],
  ["Yapamayacağımız işi almayız", "Bütçe ile beklenti arasındaki fark kapanmıyorsa bunu ilk görüşmede söyleriz. Yarım kalan bir bahçe, alınmamış bir işten pahalıdır."],
];
const team = [
  ["Peyzaj mimarı", "2 kişi", "Tasarım, projelendirme ve saha kontrolü."],
  ["Ziraat mühendisi", "1 kişi", "Bitki sağlığı, toprak analizi ve bakım programları."],
  ["Uygulama ekibi", "5 kişi", "Sert zemin, bitkilendirme, sulama ve aydınlatma imalatları."],
  ["Proje koordinasyonu", "1 kişi", "Takvim, tedarik ve haftalık müşteri raporlaması."],
];

write("hakkimizda/index.html", page({
  title: "Stüdyo",
  description: "Güven Peyzaj; tasarım, uygulama ve bakımı tek ekipte toplayan bir peyzaj mimarlığı stüdyosudur. Ekip, çalışma ilkeleri ve stüdyonun geçmişi.",
  canonical: "/hakkimizda/",
  jsonld: [crumbList([{ name: "Ana sayfa", href: "/" }, { name: "Stüdyo", href: "/hakkimizda/" }])],
  body: `${pageHero({
    eyebrow: "Stüdyo", title: "Çizen ekip, uygulayan ekiptir",
    description: `${site.foundedYear} yılından bu yana ${site.address.city} ve çevresinde peyzaj tasarımı ve uygulaması yapıyoruz. Stüdyonun kuruluş fikri basitti: tasarımla uygulamayı ayırmak, bahçelerin bozulmasının en yaygın sebebi.`,
    crumbs: [{ name: "Ana sayfa", href: "/" }, { name: "Stüdyo", href: "/hakkimizda/" }],
  })}

<section class="section section--paper">
  <div class="wrap">
    <div class="split--wide split">
      <figure class="reveal" style="margin:0;aspect-ratio:4/5;overflow:hidden">
        <img src="${photoOr("studio", "studyo")}" alt="Bahçede teknik çizim, ölçek cetveli ve taş ile ahşap malzeme numuneleri" loading="lazy" style="width:100%;height:100%;object-fit:cover">
      </figure>
      <div class="reveal">
        <p class="eyebrow">Stüdyo</p>
        <h2 class="section-title">Bir bahçeyi bozan şey genellikle tasarım değildir</h2>
        <div style="margin-top:2rem;display:grid;gap:1.25rem;color:var(--ink-soft)">
          <p>Çoğu projede çizim iyidir. Sorun, çizimin sahaya aktarılmasında çıkar: kot birkaç
            santim kaydırılır, drenaj &ldquo;nasılsa akar&rdquo; diye atlanır, projede yazan tür
            bulunamayınca muadili dikilir. Tek tek küçük görünen bu kararlar, iki yıl sonra
            bahçenin neden istenildiği gibi olmadığını açıklar.</p>
          <p>Bu yüzden stüdyoyu tasarım ve uygulamayı ayırmayacak şekilde kurduk. Projeyi çizen
            mimar sahada bulunur, uygulama ekibi sabittir ve işin sonunda muhatap tektir.</p>
        </div>

        <h3 class="eyebrow" style="margin-top:3rem">Çalışma ilkelerimiz</h3>
        <ul class="checklist">
${principles.map(([t, b]) => `          <li><span class="dash" aria-hidden="true"></span><div><b style="display:block;font-family:var(--font-display);font-size:1.25rem;font-weight:400;color:var(--forest-900)">${esc(t)}</b><span style="display:block;margin-top:0.5rem;color:var(--ink-soft)">${esc(b)}</span></div></li>`).join("\n")}
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--forest" data-tone="dark">
  <div class="wrap">
    <p class="eyebrow">Ekip</p>
    <h2 class="section-title">Dokuz kişilik sabit kadro</h2>
    <p class="lead">Proje yoğunluğuna göre büyüyüp küçülen bir taşeron havuzu yerine, aynı işi
      yıllardır birlikte yapan sabit bir ekip çalıştırıyoruz.</p>

    <dl class="tiles" style="margin-top:4rem;grid-template-columns:repeat(4,1fr);background:rgb(232 227 217 / 0.15)">
${team.map(([role, count, body]) => `      <div class="tile reveal" style="background:var(--forest-900)">
        <dt><span style="display:block;font-family:var(--font-display);font-size:1.875rem;color:var(--brass-400)">${esc(count)}</span><span class="label" style="display:block;margin-top:0.75rem;font-size:1.125rem;color:var(--sand-100)">${esc(role)}</span></dt>
        <dd style="color:var(--sage-300)">${esc(body)}</dd>
      </div>`).join("\n")}
    </dl>

    <p style="margin-top:3rem;max-width:44rem;font-size:0.9375rem;color:var(--sage-400)">
      Hizmet bölgelerimiz: ${site.serviceAreas.join(", ")} ve çevresi. İl dışı projeleri,
      saha ziyaretlerinin sıklığını baştan planlayabildiğimiz ölçekten itibaren değerlendiriyoruz.
    </p>
  </div>
</section>

${ctaBand()}`,
}));

/* ================== İLETİŞİM ================== */
const optionCards = (name, items) => items.map((o, i) =>
`            <label class="option">
              <input type="radio" name="${name}" value="${esc(o.value)}"${i === 0 ? ` id="${name}"` : ""}>
              ${esc(o.label)}
            </label>`).join("\n");

write("iletisim/index.html", page({
  title: "Tasarım Görüşmesi",
  description: "Bahçeniz için tasarım görüşmesi planlayın. İlk görüşmede araziyi birlikte geziyor, sonunda gerçekçi bir bütçe aralığı paylaşıyoruz.",
  canonical: "/iletisim/",
  jsonld: [crumbList([{ name: "Ana sayfa", href: "/" }, { name: "İletişim", href: "/iletisim/" }])],
  body: `${pageHero({
    eyebrow: "İletişim", title: "Tasarım görüşmesi planlayın",
    description: "Aşağıdaki dört adım, ilk görüşmeye hazırlıklı gelmemizi sağlıyor. Doldurması iki dakika sürer ve sizi hiçbir şeye bağlamaz.",
    crumbs: [{ name: "Ana sayfa", href: "/" }, { name: "İletişim", href: "/iletisim/" }],
  })}

<section class="section section--paper">
  <div class="wrap">
    <div class="split">
      <form class="form" data-consult-form="${site.email}" novalidate>
        <div class="form__head">
          <p class="eyebrow" style="margin:0" data-step-label>Adım 1 / 4</p>
          <p class="meta" data-step-hint>Hangi alandan bahsediyoruz?</p>
        </div>
        <div class="form__progress" aria-hidden="true"><span data-done="true"></span><span></span><span></span><span></span></div>
        <h2 class="form__step-title" data-step-title>Proje tipi</h2>

        <fieldset data-step data-title="Proje tipi" data-hint="Hangi alandan bahsediyoruz?" style="border:0;padding:0;margin:2rem 0 0;min-width:0">
          <legend class="visually-hidden">Proje tipi seçin</legend>
          <div class="options" data-error-for="projectType">
${optionCards("projectType", projectTypes)}
          </div>
        </fieldset>

        <div data-step data-title="Alan ve konum" data-hint="Ölçek ve bölge" hidden style="margin-top:2rem">
          <div class="field">
            <label for="area">Yaklaşık alan (m²)<span class="req" aria-hidden="true">*</span></label>
            <p class="hint">Tahmini bir sayı yeterli.</p>
            <input id="area" name="area" type="text" inputmode="numeric" placeholder="Örn. 450" required>
          </div>
          <div class="field">
            <label for="district">İlçe / bölge<span class="req" aria-hidden="true">*</span></label>
            <input id="district" name="district" type="text" autocomplete="address-level2" placeholder="Örn. Antakya" required>
          </div>
        </div>

        <div data-step data-title="Bütçe ve zamanlama" data-hint="Beklentiyi baştan hizalayalım" hidden style="margin-top:2rem">
          <fieldset style="border:0;padding:0;margin:0;min-width:0">
            <legend style="margin-bottom:0.75rem;font-size:0.9375rem;font-weight:500;color:var(--forest-900)">Uygulama dahil bütçe aralığınız</legend>
            <p class="hint">Bunu, doğru ölçekte bir öneri hazırlayabilmek için soruyoruz. Net bir rakam beklemiyoruz.</p>
            <div class="options" data-error-for="budget">
${optionCards("budget", budgetRanges)}
            </div>
          </fieldset>
          <fieldset style="border:0;padding:0;margin:2.25rem 0 0;min-width:0">
            <legend style="margin-bottom:0.75rem;font-size:0.9375rem;font-weight:500;color:var(--forest-900)">Ne zaman başlamayı düşünüyorsunuz?</legend>
            <div class="options" data-error-for="timeline">
${optionCards("timeline", timelines)}
            </div>
          </fieldset>
        </div>

        <div data-step data-title="İletişim" data-hint="Size nasıl dönelim?" hidden style="margin-top:2rem">
          <div class="field">
            <label for="name">Ad soyad<span class="req" aria-hidden="true">*</span></label>
            <input id="name" name="name" type="text" autocomplete="name" required>
          </div>
          <p class="hint" style="margin-top:1.5rem">Telefon ve e-postadan
            <strong style="font-weight:500;color:var(--forest-900)">en az birini</strong> doldurun.</p>
          <div class="field">
            <label for="phone">Telefon</label>
            <input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="05XX XXX XX XX">
          </div>
          <div class="field">
            <label for="email">E-posta</label>
            <input id="email" name="email" type="email" autocomplete="email" placeholder="ad@site.com">
          </div>
          <div class="field">
            <label for="notes">Eklemek istedikleriniz</label>
            <p class="hint">İsteğe bağlı — bahçeyi nasıl kullanmak istediğiniz bizim için en değerli bilgi.</p>
            <textarea id="notes" name="notes" rows="4"></textarea>
          </div>
          <div style="margin-top:1.75rem" data-error-for="consent">
            <label class="consent">
              <input id="consent" name="consent" type="checkbox" required>
              <span>Verdiğim bilgilerin talebimin değerlendirilmesi amacıyla işlenmesini kabul
                ediyorum. <a href="/gizlilik/" style="border-bottom:1px solid rgb(169 139 92 / 0.4);color:var(--forest-900)">Aydınlatma metni</a></span>
            </label>
          </div>
          <p class="meta" style="margin-top:1.25rem"><span class="req" aria-hidden="true">*</span> ile işaretli alanlar zorunludur.</p>
        </div>

        <div class="form__actions">
          <button class="text-link" type="button" data-back hidden><span>← Geri</span></button>
          <span></span>
          <button class="btn btn--primary" type="button" data-next>Devam</button>
          <button class="btn btn--primary" type="submit" data-submit hidden>Görüşme talebini gönder</button>
        </div>
      </form>

      <aside>
        <div class="sticky-card">
          <h2 class="section-title" style="font-size:1.875rem">Görüşmede ne oluyor?</h2>
          <ol style="margin-top:2rem">
${[["Araziyi birlikte geziyoruz", "Eğim, güneşlenme, rüzgâr ve mevcut bitkileri yerinde değerlendiriyoruz."],
   ["Nasıl kullanmak istediğinizi dinliyoruz", "Kaç kişisiniz, bahçede ne yapmak istiyorsunuz, bakıma ne kadar vakit ayırabiliyorsunuz."],
   ["Gerçekçi bir bütçe aralığı veriyoruz", "Görüşmenin sonunda tahmini değil, tutacak bir aralık paylaşıyoruz. Tutmayacaksa projeye başlamıyoruz."]]
  .map(([t, b], i) => `            <li style="display:flex;gap:1.25rem;padding-block:0.875rem"><span class="num">${num(i)}</span><div><b style="display:block;font-weight:500;color:var(--forest-900)">${esc(t)}</b><span style="display:block;margin-top:0.375rem;font-size:0.9375rem;color:var(--ink-soft)">${esc(b)}</span></div></li>`).join("\n")}
          </ol>

          <div style="margin-top:3rem;padding-top:2.5rem;border-top:1px solid rgb(31 46 35 / 0.12)">
            <h3 class="eyebrow">Doğrudan ulaşın</h3>
            <address style="font-style:normal">
              <p><a href="tel:${site.phoneHref}" style="font-family:var(--font-display);font-size:1.5rem;color:var(--forest-900)">${esc(site.phone)}</a></p>
              <p style="margin-top:0.875rem"><a href="mailto:${site.email}" style="color:var(--ink-soft)">${esc(site.email)}</a></p>
              <p style="margin-top:0.875rem;color:var(--ink-soft)">${esc(site.address.street)}<br>${site.address.postalCode} ${esc(site.address.district)} / ${esc(site.address.city)}</p>
              <p class="meta" style="margin-top:0.875rem">${esc(site.openingHours)}</p>
            </address>
            <a class="btn btn--outline" style="margin-top:2rem" href="${site.whatsappHref}" target="_blank" rel="noopener noreferrer">WhatsApp ile yazın</a>
          </div>
        </div>
      </aside>
    </div>
  </div>
</section>`,
}));


/* ================== FİDANLIK ================== */
const treeChip = (t) => `
            <span class="chip">${t.facts.evergreen ? "Herdem yeşil" : "Yaprak döker"}</span>
            <span class="chip">Su: ${t.facts.water.toLowerCase()}</span>
            <span class="chip">${t.facts.sun}</span>`;

write("agaclar/index.html", page({
  title: "Fidanlık — Ağaç ve Bitki Kataloğu",
  description: "Hatay ikliminde tutunan ağaç ve bitkiler; boy, saksı ölçüsü, dikim dönemi ve bakım bilgisiyle. Zeytin, defne, narenciye, servi, keçiboynuzu ve daha fazlası.",
  canonical: "/agaclar/",
  jsonld: [crumbList([{ name: "Ana sayfa", href: "/" }, { name: "Fidanlık", href: "/agaclar/" }])],
  body: `${pageHero({
    eyebrow: "Fidanlık",
    title: "Ağacı biz yetiştiriyoruz",
    description: "Projede yazan türün sahaya aynen gitmesinin tek yolu, o türü kendi fidanlığınızda yetiştirmektir. Aşağıdaki listede her tür için olgun boy, saksı ölçüsü, dikim dönemi ve bölgeye özgü bir uyarı bulacaksınız.",
    crumbs: [{ name: "Ana sayfa", href: "/" }, { name: "Fidanlık", href: "/agaclar/" }],
  })}

<section class="section section--paper">
  <div class="wrap">
    <div class="filters" data-filters role="group" aria-label="Türleri kategoriye göre filtrele">
      <button class="filter" type="button" data-filter="*" aria-pressed="true">Tümü</button>
${treeCategories.map((c) => `      <button class="filter" type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("\n")}
    </div>
    <p class="meta" style="margin-top:1.75rem" data-count aria-live="polite">${trees.length} tür gösteriliyor</p>

    <ul class="tree-grid">
${trees.map((t) => `      <li class="tree-card reveal" data-category="${esc(t.category)}">
        <a href="/agaclar/${t.slug}/">
          <div class="tree-card__figure">${scaleDiagram(t)}</div>
          <div class="tree-card__body">
            <div class="tree-card__head">
              <h2>${esc(t.name)}</h2>
              <span class="meta tnum">${t.matureHeight} m</span>
            </div>
            <p class="botanical">${esc(t.botanical)}</p>
            <p class="tree-card__summary">${esc(t.summary)}</p>
            <div class="chips">${treeChip(t)}</div>
            <p class="tree-card__sizes">
              <span class="meta">${t.sizes.length} boy seçeneği</span>
              <span class="arrow" aria-hidden="true">→</span>
            </p>
          </div>
        </a>
      </li>`).join("\n")}
    </ul>

    <p style="margin-top:3rem;max-width:44rem;font-size:0.9375rem;color:var(--ink-soft)">
      Listede olmayan bir tür arıyorsanız arayın: fidanlıkta 60'tan fazla tür bulunuyor
      ve sipariş üzerine tedarik de yapıyoruz. Toplu alımlarda (site, belediye, müteahhit)
      ayrı fiyat çalışıyoruz.
    </p>
  </div>
</section>

${ctaBand()}`,
}));

for (const t of trees) {
  const others = trees.filter((o) => o.slug !== t.slug && o.category === t.category).slice(0, 3);
  const crumbs = [
    { name: "Ana sayfa", href: "/" },
    { name: "Fidanlık", href: "/agaclar/" },
    { name: t.name, href: `/agaclar/${t.slug}/` },
  ];
  write(`agaclar/${t.slug}/index.html`, page({
    title: `${t.name} Fidanı — ${t.botanical}`,
    description: `${t.summary} Olgun boy ${t.matureHeight} m. Boy seçenekleri, dikim dönemi ve Hatay koşullarında bakım bilgisi.`,
    canonical: `/agaclar/${t.slug}/`,
    jsonld: [crumbList(crumbs), {
      "@context": "https://schema.org", "@type": "Product",
      name: `${t.name} (${t.botanical})`,
      description: t.summary,
      category: t.category,
      brand: { "@id": `${site.url}/#studyo` },
      url: `${site.url}/agaclar/${t.slug}/`,
    }],
    body: `${pageHero({
      eyebrow: `Fidanlık · ${t.category}`,
      title: t.name,
      description: t.intro,
      crumbs,
    })}

<section class="section section--paper">
  <div class="wrap">
    <div class="split">
      <div>
        <p class="botanical botanical--lg">${esc(t.botanical)}</p>

        <h2 class="section-title" style="font-size:1.875rem;margin-top:2.5rem">Boy seçenekleri</h2>
        <table class="size-table">
          <thead>
            <tr><th scope="col">Ölçü</th><th scope="col">Kap / kök</th><th scope="col">Fiyat</th></tr>
          </thead>
          <tbody>
${t.sizes.map((z) => `            <tr>
              <td>${esc(z.label)}</td>
              <td class="meta">${esc(z.pot)}</td>
              <td class="price">${esc(z.priceBand)}</td>
            </tr>`).join("\n")}
          </tbody>
        </table>
        <p class="meta" style="margin-top:1rem">
          Fiyat aralıkları gösterge niteliğindedir; güncel fiyat ve stok için arayın.
        </p>

        <div class="note" style="margin-top:3rem">
          <p class="eyebrow">Dikerken dikkat</p>
          <p>${esc(t.note)}</p>
        </div>

        <h2 class="section-title" style="font-size:1.875rem;margin-top:3.5rem">Nerede kullanılır</h2>
        <ul class="pill-list">
${t.usedFor.map((u) => `          <li><span class="pill pill--static">${esc(u)}</span></li>`).join("\n")}
        </ul>
      </div>

      <aside>
        <div class="sticky-card">
          <div class="scale-card">
            <h2 class="eyebrow">Olgun boyu</h2>
            ${scaleDiagram(t)}
            <p class="meta">Yaklaşık ${t.matureHeight} m boy, ${t.matureSpread} m taç genişliği.
              Ulaşma süresi toprak, sulama ve budamaya göre değişir.</p>
          </div>

          <dl class="spec-list">
            <div><dt>Güneş</dt><dd>${t.facts.sun}</dd></div>
            <div><dt>Su ihtiyacı</dt><dd>${t.facts.water}</dd></div>
            <div><dt>Tuza dayanım</dt><dd>${t.facts.salt}</dd></div>
            <div><dt>Büyüme hızı</dt><dd>${t.facts.growth}</dd></div>
            <div><dt>Yaprak</dt><dd>${t.facts.evergreen ? "Herdem yeşil" : "Kışın döker"}</dd></div>
            <div><dt>Dikim dönemi</dt><dd>${esc(t.planting)}</dd></div>
          </dl>

          <a class="btn btn--primary" style="width:100%;margin-top:1.75rem" href="${primaryCta.href}">Stok ve fiyat için yazın</a>
          <a class="btn btn--outline" style="width:100%;margin-top:0.75rem" href="tel:${site.phoneHref}">${esc(site.phone)}</a>
        </div>
      </aside>
    </div>
  </div>
</section>

${others.length ? `<section class="section section--sand">
  <div class="wrap">
    <h2 class="section-title" style="font-size:1.875rem">Aynı gruptan diğer türler</h2>
    <ul class="tree-grid tree-grid--compact">
${others.map((o) => `      <li class="tree-card">
        <a href="/agaclar/${o.slug}/">
          <div class="tree-card__figure">${scaleDiagram(o)}</div>
          <div class="tree-card__body">
            <div class="tree-card__head"><h3>${esc(o.name)}</h3><span class="meta tnum">${o.matureHeight} m</span></div>
            <p class="botanical">${esc(o.botanical)}</p>
            <p class="tree-card__summary">${esc(o.summary)}</p>
          </div>
        </a>
      </li>`).join("\n")}
    </ul>
    <p style="margin-top:2.5rem"><a class="text-link" href="/agaclar/"><span>Tüm kataloğu görün</span><span class="arrow" aria-hidden="true">→</span></a></p>
  </div>
</section>` : ""}

${ctaBand()}`,
  }));
}

/* ================== GİZLİLİK ================== */
const privacy = [
  ["Veri sorumlusu", `Kişisel verileriniz, veri sorumlusu sıfatıyla ${site.legalName} tarafından 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında işlenmektedir.`],
  ["İşlenen veriler", "Sitedeki danışmanlık formu aracılığıyla ad soyad, telefon numarası, e-posta adresi ile projenize ilişkin verdiğiniz alan, bölge, bütçe aralığı ve zamanlama bilgileri işlenmektedir."],
  ["İşleme amacı", "Bu veriler yalnızca talebinizin değerlendirilmesi, size dönüş yapılması ve teklif hazırlanması amacıyla işlenir. Pazarlama amaçlı kullanılmaz ve üçüncü kişilerle paylaşılmaz."],
  ["Saklama süresi", "Verileriniz, talebinizin sonuçlanmasının ardından ilgili mevzuatta öngörülen süreler boyunca saklanır ve sürenin sonunda silinir."],
  ["Haklarınız", `KVKK'nın 11. maddesi uyarınca verilerinize erişme, düzeltilmesini veya silinmesini isteme haklarına sahipsiniz. Taleplerinizi ${site.email} adresine iletebilirsiniz.`],
  ["Çerezler", "Bu sitede reklam veya profilleme amaçlı çerez kullanılmamaktadır. Yalnızca sitenin çalışması için gereken teknik çerezler kullanılır."],
];

write("gizlilik/index.html", page({
  title: "Gizlilik ve KVKK Aydınlatma Metni",
  description: "Kişisel verilerin işlenmesine ilişkin aydınlatma metni ve çerez politikası.",
  canonical: "/gizlilik/",
  body: `${pageHero({
    eyebrow: "Yasal", title: "Gizlilik ve KVKK Aydınlatma Metni",
    crumbs: [{ name: "Ana sayfa", href: "/" }, { name: "Gizlilik", href: "/gizlilik/" }],
  })}

<section class="section section--paper">
  <div class="wrap wrap--narrow">
    <div class="note" style="margin-top:0">
      <p style="font-size:0.9375rem;color:var(--ink-soft)"><strong style="color:var(--forest-900)">Not:</strong>
        Aşağıdaki metin örnek bir taslaktır ve hukuki tavsiye niteliği taşımaz. Yayına almadan önce
        şirketinizin gerçek veri işleme süreçlerine göre bir hukuk danışmanı tarafından düzenlenmelidir.</p>
    </div>

    <div style="margin-top:3.5rem;display:grid;gap:3rem">
${privacy.map(([h, b]) => `      <section>
        <h2 class="section-title" style="font-size:1.5rem">${esc(h)}</h2>
        <p style="margin-top:1rem;color:var(--ink-soft)">${esc(b)}</p>
      </section>`).join("\n")}
    </div>
  </div>
</section>`,
}));

/* ================== 404 ================== */
write("404.html", page({
  title: "Sayfa bulunamadı",
  description: "Aradığınız sayfa taşınmış veya hiç var olmamış olabilir.",
  canonical: "/404.html",
  body: `<section class="page-hero" data-tone="dark" style="min-height:70svh;display:flex;align-items:center">
  <div class="wrap wrap--narrow" style="text-align:center">
    <p class="eyebrow">404</p>
    <h1 style="margin-inline:auto">Bu sayfa bulunamadı</h1>
    <p class="lead" style="margin-inline:auto">Aradığınız sayfa taşınmış veya hiç var olmamış olabilir.
      Projelerimize göz atabilir ya da doğrudan bize yazabilirsiniz.</p>
    <div class="cta-band__actions">
      <a class="btn btn--light" href="/projeler/">Projeleri inceleyin</a>
      <a class="btn btn--ghost" href="/">Ana sayfaya dönün</a>
    </div>
  </div>
</section>`,
}));

/* ================== SITEMAP + ROBOTS ================== */
const today = new Date().toISOString().slice(0, 10);
const urls = [
  ["/", "1.0"], ["/hizmetler/", "0.9"], ["/projeler/", "0.9"], ["/bolgeler/", "0.9"],
  ["/surec/", "0.7"], ["/hakkimizda/", "0.7"], ["/iletisim/", "0.8"],
  ...services.map((s) => [`/hizmetler/${s.slug}/`, "0.8"]),
  ...regions.map((r) => [`/bolgeler/${r.slug}/`, "0.8"]),
  ...projects.map((p) => [`/projeler/${p.slug}/`, "0.7"]),
  ["/agaclar/", "0.9"],
  ...trees.map((t) => [`/agaclar/${t.slug}/`, "0.7"]),
];

write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, p]) => `  <url>
    <loc>${site.url}${u}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p}</priority>
  </url>`).join("\n")}
</urlset>
`);

write("robots.txt", `User-agent: *
Allow: /
Disallow: /gizlilik/

Sitemap: ${site.url}/sitemap.xml
`);

console.log(`✓ ${urls.length + 2} sayfa üretildi → site/`);
