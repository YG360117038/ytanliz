import { Inter, Playfair_Display } from "next/font/google";

/* BRAND.md §7 — Türkçe zorunluluğu:
   `latin-ext` alt kümesi olmadan ğ ü ş ı İ ö ç karakterleri bozuk render olur. */

export const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
