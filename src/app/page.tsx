import type { Metadata } from "next";
import { CtaBand } from "@/components/home/cta-band";
import { FaqSection } from "@/components/home/faq-section";
import { ProjectIndex } from "@/components/home/project-index";
import { Hero } from "@/components/home/hero";
import { Philosophy } from "@/components/home/philosophy";
import { ProcessPreview } from "@/components/home/process-preview";
import { ServicesOverview } from "@/components/home/services-overview";
import { Testimonials } from "@/components/home/testimonials";
import { featuredProjects, projects } from "@/content/projects";
import { site } from "@/content/site";
import { withResolvedImage } from "@/lib/assets";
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
      <ServicesOverview />
      <Philosophy />
      {/* Künye rakamları artık hero'nun alt şeridinde; ayrı bir güven
          bandı aynı bilgiyi tekrarlıyordu. */}
      <ProjectIndex
        projects={withResolvedImage(featuredProjects)}
        totalCount={projects.length}
      />
      <ProcessPreview />
      <Testimonials />
      <FaqSection />
      <CtaBand />
      <JsonLd data={faqJsonLd()} />
    </>
  );
}
