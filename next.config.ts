import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statik export: çıktı saf HTML/CSS/JS olur ve her hostinge (Vercel, Netlify,
  // GitHub Pages veya klasik cPanel) yüklenebilir. Türkiye'deki paylaşımlı
  // hosting senaryosu için bilinçli tercih.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
