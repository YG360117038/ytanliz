import type { MetadataRoute } from "next";

/* `output: export` ile sitemap.xml build sırasında bir kez üretilir. */
export const dynamic = "force-static";
import { projects } from "@/content/projects";
import { regions } from "@/content/regions";
import { services } from "@/content/services";
import { site } from "@/content/site";

/** Statik export sırasında /sitemap.xml olarak üretilir. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    { path: "/", priority: 1 },
    { path: "/hizmetler/", priority: 0.9 },
    { path: "/projeler/", priority: 0.9 },
    { path: "/bolgeler/", priority: 0.9 },
    { path: "/surec/", priority: 0.7 },
    { path: "/hakkimizda/", priority: 0.7 },
    { path: "/iletisim/", priority: 0.8 },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.url}${route.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: `${site.url}/hizmetler/${service.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    /* Bölge sayfaları yerel aramanın giriş kapısıdır; hizmet sayfalarıyla
       aynı öncelikte tutulur. */
    ...regions.map((region) => ({
      url: `${site.url}/bolgeler/${region.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...projects.map((project) => ({
      url: `${site.url}/projeler/${project.slug}/`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
