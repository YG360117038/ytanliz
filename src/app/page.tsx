import type { Metadata } from "next";
import { CtaBand } from "@/components/home/cta-band";
import { FaqSection } from "@/components/home/faq-section";
import { FeaturedWork } from "@/components/home/featured-work";
import { Hero } from "@/components/home/hero";
import { Philosophy } from "@/components/home/philosophy";
import { ProcessPreview } from "@/components/home/process-preview";
import { ServicesOverview } from "@/components/home/services-overview";
import { Testimonials } from "@/components/home/testimonials";
import { TrustBar } from "@/components/home/trust-bar";
import { site } from "@/content/site";
import { faqJsonLd, JsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: `${site.name} — Peyzaj Mimarlığı ve Bahçe Uygulaması`,
  description:
    "Villa, müstakil konut ve butik ticari alanlar için peyzaj tasarımı, bahçe uygulaması ve yıllık bakım. Projeyi çizen ekip sahada da bulunur; bitkiler iki yıl garantilidir.",
  alternates: { canonical: "/" },
};

/* Ana sayfa akışı — BRAND.md §9.
   Sıralama, alıcının kafasındaki sorulara sırayla cevap verir. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <Philosophy />
      <FeaturedWork />
      <ProcessPreview />
      <Testimonials />
      <FaqSection />
      <CtaBand />
      <JsonLd data={faqJsonLd()} />
    </>
  );
}
