import type { MetadataRoute } from "next";

/* `output: export` ile robots.txt build sırasında bir kez üretilir. */
export const dynamic = "force-static";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Yasal sayfa dizine eklenmez; arama sonucunda değer taşımaz.
      disallow: ["/gizlilik/"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
