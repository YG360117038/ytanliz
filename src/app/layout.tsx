import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { RouteFocus } from "@/components/route-focus";
import { SiteHeader } from "@/components/site-header";
import { inter, playfair } from "@/lib/fonts";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Hatay Peyzaj Mimarlığı ve Bahçe Uygulaması`,
    // Her sayfa kendi başlığını verir; marka adı sonda tekrar eder.
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  /* Yerel arama niyetine göre sıralı: önce il + hizmet, sonra ilçe,
     sonra genel hizmet terimleri. */
  keywords: [
    "Hatay peyzaj",
    "Hatay bahçe düzenleme",
    "Antakya peyzaj",
    "Antakya bahçe düzenleme",
    "İskenderun peyzaj",
    "Defne peyzaj",
    "Arsuz peyzaj",
    "Hatay peyzaj mimarı",
    "Hatay villa bahçesi tasarımı",
    "Hatay rulo çim",
    "Hatay otomatik sulama sistemi",
    "Hatay dikey bahçe",
    "Hatay bahçe bakım",
    "peyzaj uygulama Hatay",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.shortDescription,
    url: site.url,
    images: [
      {
        url: "/images/hero-ana.jpg",
        width: 1200,
        height: 630,
        alt: "Altın saatte teraslanmış villa bahçesi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.shortDescription,
    images: ["/images/hero-ana.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#1F2E23",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased">
        {/* Klavye ve ekran okuyucu kullanıcıları için içeriğe atlama bağlantısı */}
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[100] focus:rounded-full focus:bg-forest-900 focus:px-6 focus:py-3 focus:text-sand-100"
        >
          İçeriğe geç
        </a>

        <RouteFocus />
        <SiteHeader />
        {/* tabIndex={-1}: programatik odak alabilsin, sekme sırasına girmesin */}
        <main id="icerik" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />

        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
