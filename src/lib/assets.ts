import fs from "node:fs";
import path from "node:path";

/* ------------------------------------------------------------------
   Görsel çözümleme — YALNIZCA SUNUCU TARAFI

   Bu modül `node:fs` kullanır ve asla bir istemci bileşenine
   (`"use client"`) import edilmemelidir. İstemci tarafında görsel
   göstermesi gereken bileşenler, çözülmüş yolu prop olarak alır.
   ------------------------------------------------------------------ */

const PUBLIC_DIR = path.join(process.cwd(), "public");
const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

/**
 * İstenen yolu, `public/` içinde gerçekten var olan bir dosyaya çözer.
 * Uzantı esnektir: içerik dosyasında `.jpg` yazsa da klasöre `.webp`
 * bırakıldığında bulunur. Dosya yoksa `null` döner ve yer tutucu çizilir.
 */
export function resolveAsset(src: string): string | null {
  const withoutExt = src.replace(/\.[^./]+$/, "");
  const candidates = [src, ...EXTENSIONS.map((ext) => withoutExt + ext)];

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(path.join(PUBLIC_DIR, candidate))) return candidate;
    } catch {
      // Dosya sistemi okunamazsa yer tutucuya düş.
    }
  }
  return null;
}

/** Bir listedeki her nesnenin görselini önceden çözer.
 *  İstemci bileşenlerine veri geçirmeden önce sunucuda çağrılır. */
export function withResolvedImage<T extends { image: string }>(
  items: T[],
): (T & { resolvedImage: string | null })[] {
  return items.map((item) => ({
    ...item,
    resolvedImage: resolveAsset(item.image),
  }));
}
