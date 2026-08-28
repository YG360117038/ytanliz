import { faqs } from "@/content/faq";
import { services } from "@/content/services";
import { site } from "@/content/site";

/* Yapısal veri — Google'ın yerel işletme ve SSS sonuçlarını zenginleştirmesi
   için gereklidir. Yerel arama görünürlüğünde en yüksek getirili tek teknik iş. */

export function localBusinessJsonLd() {
  return {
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
    image: `${site.url}/images/hero-ana.jpg`,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.district,
      addressRegion: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: site.serviceAreas.map((area) => ({
      "@type": "Place",
      name: `${area}, ${site.address.city}`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Peyzaj hizmetleri",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `${site.url}/hizmetler/${service.slug}/`,
        },
      })),
    },
    sameAs: Object.values(site.social),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.href}`,
    })),
  };
}

/** JSON-LD'yi güvenli biçimde sayfaya gömer. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
