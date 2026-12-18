/* ===========================================================================
   tools/sahne.mjs — ana sayfadaki sürüklenebilir panoramanın katmanlarını üretir
   ---------------------------------------------------------------------------
   Bu betik SİTENİN ÇALIŞMASI İÇİN GEREKLİ DEĞİLDİR. Ürettiği .webp dosyaları
   site/assets/images/ altında durur ve index.html onları doğrudan çağırır.
   Betiği yalnızca sahneyi değiştirmek istediğinizde çalıştırırsınız:

       node tools/sahne.mjs

   Neden SVG çizip raster'a çeviriyoruz? Panorama 4200 piksel genişliğinde ve
   içinde yüzlerce ağaç var; bunu satır içi SVG olarak koymak HTML'i yüz
   kilobaytlarca şişirirdi. webp'de aynı görüntü 20-30 KB. Keskin kalması
   gereken öğeler (insan silueti, ölçü çizgileri) sayfada SVG olarak durur.

   Katman genişlikleri paralaks'ı belirler: dar katman az kayar (uzak),
   geniş katman çok kayar (yakın). Ayrı bir "paralaks katsayısı" yok.
   =========================================================================== */

import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const { chromium } = createRequire(import.meta.url)("playwright");

const OUT = path.join(process.cwd(), "site", "assets", "images");
const TMP = fs.mkdtempSync("/tmp/guven-sahne-");

/* Yinelenebilir rastgelelik: aynı tohum, aynı manzara. Math.random() ile
   her çalıştırmada başka bir resim çıkardı ve fark gözden geçirilemezdi. */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ---------- RENKLER (gündüz paletine göre çizilir) -------------------------
   Akşam ve gece, CSS'te filtre + örtü ile elde edilir; üç ayrı dosya seti
   tutmak ilk yük bütçesini üçe katlardı.                                   */
const C = {
  uzakDag:   ["#8fb0a4", "#6e9385"],
  yakinDag:  ["#5c8471", "#44685a"],
  tepeUst:   "#7aa882",
  tepeAlt:   "#5e8d69",
  toprak:    "#8a6f52",
  toprakKoyu:"#6d5740",
  cim:       "#6fa06a",
  cimKoyu:   "#4f7a52",
  yaprak:    ["#2f6b3a", "#3c8046", "#4d9455", "#276030"],
  govde:     "#5a4632",
  tas:       "#b9b2a3",
  tasKoyu:   "#8e897c",
  beton:     "#cfcabc",
  su:        "#7fb6c4",
  saksi:     "#b4683f",
  file:      "#9fb8a6",
};

/* ---------- ÇİZİM PARÇALARI ------------------------------------------ */

// Olgun ağaç: üst üste binen elipslerden bir taç. Boy parametreyle ölçeklenir.
function agac(x, base, h, r, tone, seed) {
  const rnd = rng(seed);
  const govdeH = h * 0.42;
  const tacR = r;
  const tacY = base - govdeH - tacR * 0.55;
  let g = `<path d="M${x - h * 0.028} ${base} L${x - h * 0.016} ${base - govdeH} L${x + h * 0.016} ${base - govdeH} L${x + h * 0.028} ${base} Z" fill="${C.govde}"/>`;
  const n = 5 + Math.floor(rnd() * 3);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd();
    const rr = tacR * (0.52 + rnd() * 0.3);
    const cx = x + Math.cos(a) * tacR * 0.42;
    const cy = tacY + Math.sin(a) * tacR * 0.3;
    g += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(rr * 0.86).toFixed(1)}" fill="${tone[i % tone.length]}"/>`;
  }
  return g;
}

// Servi / dikey form: ince koni.
function servi(x, base, h, tone) {
  const w = h * 0.17;
  return `<path d="M${x} ${base - h} Q${x + w} ${base - h * 0.45} ${x + w * 0.62} ${base} L${x - w * 0.62} ${base} Q${x - w} ${base - h * 0.45} ${x} ${base - h} Z" fill="${tone}"/>`;
}

// Fidanlık fidanı: saksı + küçük taç. Sıra sıra dizilir.
function fidan(x, base, h, seed) {
  const rnd = rng(seed);
  const potW = h * 0.3, potH = h * 0.26;
  let g = `<path d="M${x - potW / 2} ${base - potH} L${x + potW / 2} ${base - potH} L${x + potW * 0.36} ${base} L${x - potW * 0.36} ${base} Z" fill="${C.saksi}"/>`;
  g += `<rect x="${x - potW / 2}" y="${base - potH}" width="${potW}" height="${potH * 0.17}" fill="#9c5634"/>`;
  g += `<path d="M${x - h * 0.014} ${base - potH} L${x + h * 0.014} ${base - potH} L${x + h * 0.01} ${base - h * 0.62} L${x - h * 0.01} ${base - h * 0.62} Z" fill="${C.govde}"/>`;
  const r = h * 0.2;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + rnd() * 0.8;
    g += `<ellipse cx="${(x + Math.cos(a) * r * 0.4).toFixed(1)}" cy="${(base - h * 0.74 + Math.sin(a) * r * 0.28).toFixed(1)}" rx="${(r * 0.6).toFixed(1)}" ry="${(r * 0.5).toFixed(1)}" fill="${C.yaprak[i % 4]}"/>`;
  }
  return g;
}

// Çalı öbeği / örtücü.
function cali(x, base, w, h, tone, seed) {
  const rnd = rng(seed);
  let g = "";
  for (let i = 0; i < 5; i++) {
    g += `<ellipse cx="${(x + (rnd() - 0.5) * w).toFixed(1)}" cy="${(base - rnd() * h * 0.5).toFixed(1)}" rx="${(w * (0.22 + rnd() * 0.2)).toFixed(1)}" ry="${(h * (0.4 + rnd() * 0.4)).toFixed(1)}" fill="${tone[i % tone.length]}"/>`;
  }
  return g;
}

// Kuru örgü istinat duvarı: taş taş örülmüş görünsün.
function duvar(x, y, w, h, seed) {
  const rnd = rng(seed);
  let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.tasKoyu}"/>`;
  const sh = 11;
  for (let row = 0, yy = y + 2; yy < y + h - 2; row++, yy += sh) {
    let xx = x + 2 + (row % 2 ? sh * 0.5 : 0);
    while (xx < x + w - 4) {
      const sw = sh * (1.1 + rnd() * 1.1);
      g += `<rect x="${xx.toFixed(1)}" y="${yy.toFixed(1)}" width="${Math.min(sw, x + w - 3 - xx).toFixed(1)}" height="${(sh - 2.2).toFixed(1)}" rx="2" fill="${rnd() > 0.5 ? C.tas : "#aaa396"}"/>`;
      xx += sw + 2.2;
    }
  }
  return g;
}

/* ---------- KATMAN 1: UZAK AMANOS SİLUETİ (dar → az kayar) ------------ */

function katmanAmanos(W, H) {
  const rnd = rng(7301);
  const sirt = (base, amp, fill, op) => {
    let d = `M0 ${H} L0 ${base}`;
    for (let x = 0; x <= W; x += 60) {
      const y = base - Math.sin(x / 260) * amp - Math.sin(x / 71 + 1.7) * amp * 0.35 - rnd() * amp * 0.18;
      d += ` L${x} ${y.toFixed(1)}`;
    }
    return `<path d="${d} L${W} ${H} Z" fill="${fill}" opacity="${op}"/>`;
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><linearGradient id="pus" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${C.uzakDag[0]}"/><stop offset="1" stop-color="${C.uzakDag[1]}"/></linearGradient></defs>
${sirt(H * 0.66, H * 0.30, "url(#pus)", "0.85")}
${sirt(H * 0.80, H * 0.20, C.yakinDag[0], "0.9")}
${sirt(H * 0.92, H * 0.12, C.yakinDag[1], "1")}
</svg>`;
}

/* ---------- KATMAN 2: ORTA TEPELER (zeytinlik dokusu) ----------------- */

function katmanTepeler(W, H) {
  const rnd = rng(4412);
  let d = `M0 ${H} L0 ${H * 0.58}`;
  for (let x = 0; x <= W; x += 48) {
    const y = H * 0.58 - Math.sin(x / 340) * H * 0.16 - Math.sin(x / 93 + 0.6) * H * 0.05;
    d += ` L${x} ${y.toFixed(1)}`;
  }
  let g = `<path d="${d} L${W} ${H} Z" fill="url(#tepe)"/>`;
  // Zeytin ağacı noktaları: sıra sıra, perspektifle küçülerek.
  for (let row = 0; row < 7; row++) {
    const yBase = H * (0.62 + row * 0.055);
    const step = 34 + row * 7;
    for (let x = -20 + (row % 2) * step * 0.5; x < W + 20; x += step) {
      const y = yBase - Math.sin(x / 340) * H * 0.16 * (1 - row / 9) + rnd() * 4;
      const r = 5 + row * 1.5;
      g += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r * 0.8).toFixed(1)}" fill="${C.yaprak[(row + Math.floor(x)) % 4]}" opacity="${(0.45 + row * 0.07).toFixed(2)}"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><linearGradient id="tepe" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${C.tepeUst}"/><stop offset="1" stop-color="${C.tepeAlt}"/></linearGradient></defs>
${g}</svg>`;
}

/* ---------- KATMAN 3: ŞERİT — işin kendisi ---------------------------
   Soldan sağa üç perde:
     A. Fidanlık      (0 – 0,33)  sıra sıra fidan, gölgelik file, sulama hattı
     B. Şantiye       (0,33 – 0,63) kazı, teraslama, istinat duvarı, drenaj
     C. Olgun bahçe   (0,63 – 1)  büyümüş ağaçlar, sert zemin, havuz kenarı
   ------------------------------------------------------------------- */

function katmanSerit(W, H) {
  const rnd = rng(9087);
  const A = W * 0.34, B = W * 0.64;
  const taban = H * 0.80;          // vadi tabanı: fidanlık burada
  const tepe  = H * 0.50;          // en üst teras: olgun bahçe burada
  const basamak = 3;               // üç teras, üç istinat duvarı

  /* Tek bir zemin profili. Üç perde de bunun üstüne oturur, böylece
     aralarında dik duvarlar oluşmaz — arazi akar. */
  const riserW = 26;
  const kademeler = [];            // [xDuvar, yUst, yAlt]
  for (let i = 0; i < basamak; i++) {
    const x = A + ((B - A) / basamak) * (i + 0.72);
    const yAlt = taban - ((taban - tepe) / basamak) * i;
    const yUst = taban - ((taban - tepe) / basamak) * (i + 1);
    kademeler.push([x, yUst, yAlt]);
  }
  function zeminY(x) {
    if (x <= kademeler[0][0]) return taban;
    for (let i = 0; i < kademeler.length; i++) {
      const [kx, yU] = kademeler[i];
      const sonraki = kademeler[i + 1];
      if (!sonraki || x < sonraki[0]) return yU;
    }
    return tepe;
  }

  let d = `M0 ${H} L0 ${taban}`;
  for (const [kx, yU, yA] of kademeler) d += ` L${kx.toFixed(0)} ${yA.toFixed(0)} L${(kx + riserW).toFixed(0)} ${yU.toFixed(0)}`;
  d += ` L${W} ${tepe} L${W} ${H} Z`;
  let g = `<path d="${d}" fill="url(#zem)"/>`;

  // Risers: kuru örgü istinat duvarları — arazinin görünmeyen yarısı.
  for (const [kx, yU, yA] of kademeler) g += duvar(kx, yU, riserW, yA - yU + 3, Math.floor(kx));

  /* --- A. FİDANLIK (vadi tabanı) --- */
  g += `<g opacity="0.6">`;
  for (let x = 46; x < A - 70; x += 126) g += `<rect x="${x}" y="${taban - H * 0.26}" width="4" height="${H * 0.26}" fill="${C.govde}"/>`;
  g += `<rect x="46" y="${taban - H * 0.26}" width="${A - 116}" height="5" fill="${C.govde}"/>`;
  g += `<rect x="46" y="${taban - H * 0.255}" width="${A - 116}" height="${H * 0.022}" fill="${C.file}" opacity="0.55"/>`;
  g += `</g>`;
  for (let row = 0; row < 4; row++) {
    const yb = taban + row * H * 0.045;
    const sc = 1 + row * 0.24;
    for (let x = 36; x < A - 30; x += 48 * sc) g += fidan(x + (row % 2) * 15, yb, H * 0.125 * sc, Math.floor(x + row * 37));
  }
  g += `<rect x="26" y="${taban + H * 0.195}" width="${A - 46}" height="3" rx="1.5" fill="#3f4f46" opacity="0.6"/>`;

  /* --- B. ŞANTİYE: her terasta bir iş aşaması --- */
  // 1. teras: kazı ve drenaj hendeği
  const t0 = kademeler[0];
  g += `<rect x="${A + 18}" y="${taban - 16}" width="${(t0[0] - A - 40).toFixed(0)}" height="16" fill="${C.toprakKoyu}"/>`;
  g += `<rect x="${A + 30}" y="${taban - 12}" width="${(t0[0] - A - 64).toFixed(0)}" height="9" rx="4.5" fill="#4a5a52"/>`;
  for (let i = 0; i < 90; i++) {
    const x = A + 20 + rnd() * (t0[0] - A - 44);
    g += `<circle cx="${x.toFixed(0)}" cy="${(taban - 14 + rnd() * 13).toFixed(0)}" r="${(1.5 + rnd() * 2.1).toFixed(1)}" fill="${rnd() > 0.5 ? C.tas : C.tasKoyu}" opacity="0.85"/>`;
  }
  // 2. teras: malzeme istifi
  const t1 = kademeler[1];
  for (let i = 0; i < 4; i++) g += `<rect x="${t1[0] - 150 + i * 1.5}" y="${t1[2] - 14 - i * 12}" width="58" height="11" fill="${i % 2 ? C.tas : C.tasKoyu}"/>`;
  g += `<path d="M${t1[0] - 60} ${t1[2]} L${t1[0] - 28} ${t1[2] - 30} L${t1[0] - 2} ${t1[2]} Z" fill="${C.toprakKoyu}"/>`;
  // 3. teras: yeni dikilmiş, henüz küçük ağaçlar — geçiş burada
  const t2 = kademeler[2];
  for (let i = 0; i < 4; i++) {
    const x = t2[0] - 230 + i * 62;
    if (x > t1[0] + 30) g += agac(x, t2[2], H * 0.115, H * 0.038, C.yaprak, 500 + i);
  }

  /* --- C. OLGUN BAHÇE (en üst teras) --- */
  // Sert zemin / oturma terası
  const pX = B + W * 0.04, pW = W * 0.15;
  g += `<rect x="${pX}" y="${tepe + H * 0.035}" width="${pW}" height="${H * 0.085}" fill="${C.beton}"/>`;
  for (let i = 1; i < 6; i++) g += `<rect x="${pX + i * (pW / 6)}" y="${tepe + H * 0.035}" width="2" height="${H * 0.085}" fill="#bcb7a9"/>`;
  // Havuz
  const hX = W - W * 0.165;
  g += `<rect x="${hX}" y="${tepe + H * 0.04}" width="${W * 0.125}" height="${H * 0.095}" rx="6" fill="${C.su}"/>`;
  g += `<rect x="${hX}" y="${tepe + H * 0.04}" width="${W * 0.125}" height="${H * 0.026}" rx="6" fill="#9ccbd6" opacity="0.7"/>`;
  // Olgun ağaçlar
  [[B + 46, 0.30, 0.100], [B + 210, 0.24, 0.082], [B + 390, 0.35, 0.118],
   [B + 560, 0.22, 0.072], [B + 720, 0.29, 0.096]].forEach(([x, hh, rr], i) => {
    if (x < W - 30) g += agac(x, tepe + 3, H * hh, H * rr, C.yaprak, 900 + i);
  });
  [B + 130, B + 300, B + 650].forEach((x) => { if (x < W - 20) g += servi(x, tepe + 3, H * 0.30, C.yaprak[3]); });
  // Alt kat bitkilendirme — teras kenarını yumuşatır
  for (let x = B - 10; x < W - 8; x += 54) g += cali(x, tepe + H * 0.018, 46, H * 0.04, [C.cimKoyu, C.cim, C.yaprak[2]], Math.floor(x));
  // Teras kenarı boyunca da bir şerit, duvar üstü sert görünmesin
  for (const [kx, yU] of kademeler) g += cali(kx + riserW + 16, yU + H * 0.012, 40, H * 0.030, [C.cimKoyu, C.cim], Math.floor(kx + 7));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><linearGradient id="zem" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${C.cim}"/><stop offset="0.30" stop-color="${C.toprak}"/><stop offset="0.62" stop-color="#5e4b37"/><stop offset="1" stop-color="#41351f"/></linearGradient></defs>
${g}</svg>`;
}

/* ---------- KATMAN 4: ÖN OTLAR (geniş → çok kayar) -------------------- */

function katmanOn(W, H) {
  const rnd = rng(2255);
  let g = "";
  for (let x = -10; x < W + 10; x += 15) {
    const h = H * (0.45 + rnd() * 0.55);
    const lean = (rnd() - 0.5) * 26;
    const tone = ["#23502c", "#2c6334", "#1d4425", "#35713d"][Math.floor(rnd() * 4)];
    g += `<path d="M${x} ${H} Q${(x + lean * 0.4).toFixed(1)} ${(H - h * 0.55).toFixed(1)} ${(x + lean).toFixed(1)} ${(H - h).toFixed(1)}" stroke="${tone}" stroke-width="${(2 + rnd() * 2.6).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  }
  // Birkaç iri yaprak: yakınlık hissi
  for (let i = 0; i < 7; i++) {
    const x = rnd() * W, y = H - rnd() * H * 0.22;
    const r = 13 + rnd() * 16;
    g += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(0)}" ry="${(r * 0.55).toFixed(0)}" fill="#1c4123" opacity="${(0.55 + rnd() * 0.35).toFixed(2)}" transform="rotate(${(rnd() * 60 - 30).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><filter id="yum" x="-5%" y="-5%" width="110%" height="110%">
<feGaussianBlur stdDeviation="1.4"/></filter></defs>
<g filter="url(#yum)">${g}</g><path d="M0 ${H} L${W} ${H} L${W} ${H - H * 0.20} Q${W * 0.5} ${H - H * 0.32} 0 ${H - H * 0.20} Z" fill="#27512f"/></svg>`;
}

/* ---------- RENDER ---------------------------------------------------- */

/* `dar`: mobil varyantın HEDEF GENİŞLİĞİ (piksel). Yükseklik orantıdan
   hesaplanır, yani kadraj birebir aynı kalır — yalnızca çözünürlük düşer.
   Bu sayılar TAHMİN DEĞİL, ölçüm:

   Katmanlar `width:auto; height:%` ile boyutlanır. Yani bir katmanın
   ekranda kapladığı genişlik GÖRÜNÜM ALANININ GENİŞLİĞİNE DEĞİL, sahnenin
   YÜKSEKLİĞİNE bağlıdır:  genişlik = sahneYüksekliği × yüzde × (w/h).
   390×844 bir telefonda ölçülen gerçek yerleşim genişlikleri:

       sahne-amanos   1322 px   (doğal 2400 → 1,82 kat fazla)
       sahne-tepeler  1456 px   (doğal 3000 → 2,06 kat fazla)
       sahne-serit    2832 px   (doğal 4200 → 1,48 kat fazla)
       sahne-on       2452 px   (doğal 4000 → 1,63 kat fazla)

   Yani telefonda katman 390 px değil, 1300-2800 px genişliğinde duruyor;
   taşmanın tamamı sürüklenebilir alan.

   NEDEN TAM OLARAK YARISI? İki sebep, ikisi de ölçülmüş:

   a) ORAN BİREBİR KALSIN. Katman `width:auto` olduğu için ekrandaki
      genişliği DOĞAL ORANDAN çıkar; --tasma = offsetWidth - clientWidth de
      oradan gelir. Oran 1 piksel kayarsa sürükleme mesafesi değişir.
      Serbest genişlik denendi (tepeler 1320×282, ön 1800×86): oran
      3000/640=4,6875 iken 4,6809'a düştü ve --tasma geniş varyantta
      1066 px, darda 1064 px; ön katmanda 2062 px'e karşı 2048 px çıktı.
      Tam yarı (÷2) her katmanda oranı birebir korur, --tasma aynı kalır.

   b) DAHA DARI GÖRÜNÜR ŞEKİLDE BOZUYOR. Telefonda şerit 2832 px yer
      kaplıyor; 1400 px'lik bir dosya orada 2,02 kat büyütülür. 390×844
      ekran görüntüsünde saksı kenarları ve kuru örgü duvarın taşları
      lapaya dönüyordu. ÷2 ile büyütme 1,35 kat; aynı kırpıtıda saksı
      kenarı duruyor. Ölçülen PSNR (telefonun gerçek gösterim boyutunda,
      geniş dosya referans): şerit ÷2 → 39,6 dB, 1400 px → 37,2 dB. */
const KATMANLAR = [
  { ad: "sahne-amanos",  w: 2400, h: 620, kalite: 68, dar: 1200, svg: katmanAmanos },
  { ad: "sahne-tepeler", w: 3000, h: 640, kalite: 70, dar: 1500, svg: katmanTepeler },
  { ad: "sahne-serit",   w: 4200, h: 760, kalite: 76, dar: 2100, svg: katmanSerit  },
  { ad: "sahne-on",      w: 4000, h: 190, kalite: 68, alfa: 38, dar: 2000, svg: katmanOn     },
];

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const rapor = [];

/* Tek bir SVG'yi istenen piksel ölçüsünde rasterize eder.
   ÖNEMLİ: SVG METNİ HER İKİ ÖLÇEKTE DE AYNI. Çizimi küçük genişlikle
   yeniden ÜRETMİYORUZ (o zaman rng() başka sayılar verir, ağaçlar başka
   yere düşer, dar varyant geniş olanla hizalanmazdı). Aynı viewBox'ı CSS
   ile küçültüyoruz: vektör olduğu için kadraj birebir korunur. */
async function rasterize(svg, w, h, pngYol) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.setContent(
    `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}svg{display:block;width:${w}px;height:${h}px}</style>${svg}`,
    { waitUntil: "load" }
  );
  fs.writeFileSync(pngYol, await page.screenshot({ type: "png", omitBackground: true }));
  await page.close();
}

function webpYaz(pngYol, webpYol, kalite, alfa) {
  const args = [pngYol, "-quality", String(kalite), "-define", "webp:method=6"];
  // libwebp alfa kanalını varsayılan olarak KAYIPSIZ sıkıştırır. Saydam
  // kenarı çok olan katmanlarda dosyayı üçe katlayan şey budur.
  if (alfa) args.push("-define", "webp:alpha-quality=" + alfa);
  args.push(webpYol);
  execFileSync("convert", args);
  return fs.statSync(webpYol).size;
}

for (const k of KATMANLAR) {
  const svg = k.svg(k.w, k.h);
  const svgYol = path.join(TMP, k.ad + ".svg");
  fs.writeFileSync(svgYol, svg);

  /* --- geniş (masaüstü) — DEĞİŞMEZ: ana sayfa bu dosyaları kullanıyor --- */
  const pngYol = path.join(TMP, k.ad + ".png");
  await rasterize(svg, k.w, k.h, pngYol);
  const webpYol = path.join(OUT, k.ad + ".webp");
  rapor.push([k.ad + ".webp", k.w + "×" + k.h, webpYaz(pngYol, webpYol, k.kalite, k.alfa)]);

  /* --- dar (mobil) --- */
  if (k.dar) {
    const dw = k.dar;
    const dh = Math.round((k.h * dw) / k.w);   // oran korunur
    const dPng = path.join(TMP, k.ad + "-dar.png");
    await rasterize(svg, dw, dh, dPng);
    const dWebp = path.join(OUT, k.ad + "-dar.webp");
    rapor.push([k.ad + "-dar.webp", dw + "×" + dh, webpYaz(dPng, dWebp, k.kalite, k.alfa)]);
  }
}

await browser.close();
fs.rmSync(TMP, { recursive: true, force: true });

const satir = (r) =>
  `  ${r[0].padEnd(24)} ${r[1].padStart(10)}  ${String(r[2]).padStart(7)} B  ${(r[2] / 1024).toFixed(1).padStart(6)} KiB`;
const topla = (f) => rapor.filter(f).reduce((a, r) => a + r[2], 0);
console.log(rapor.map(satir).join("\n"));
const g = topla((r) => !r[0].includes("-dar")), d = topla((r) => r[0].includes("-dar"));
console.log(`  ${"TOPLAM geniş".padEnd(24)} ${"".padStart(10)}  ${String(g).padStart(7)} B  ${(g / 1024).toFixed(1).padStart(6)} KiB`);
console.log(`  ${"TOPLAM dar".padEnd(24)} ${"".padStart(10)}  ${String(d).padStart(7)} B  ${(d / 1024).toFixed(1).padStart(6)} KiB  (geniş kümenin %${((d / g) * 100).toFixed(0)}'i)`);
