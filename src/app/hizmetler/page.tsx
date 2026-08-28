import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/home/cta-band";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { services } from "@/content/services";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Peyzaj tasarımı ve projelendirme, bahçe uygulaması, otomatik sulama, çatı bahçeleri, havuz çevresi düzenlemesi ve yıllık bakım sözleşmeleri.",
  alternates: { canonical: "/hizmetler/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Hizmetler"
        title="Tasarımdan bakıma, tek sorumluluk"
        description="Altı hizmet başlığının tamamını aynı ekip yürütür. Yalnızca tasarım almak da mümkündür; bu durumda projeyi başka bir ekibin eksiksiz uygulayabileceği detayda teslim ederiz."
        breadcrumbs={[
          { name: "Ana sayfa", href: "/" },
          { name: "Hizmetler", href: "/hizmetler/" },
        ]}
      />

      <Section tone="paper">
        <Container size="wide">
          <ul className="space-y-px bg-forest-900/10">
            {services.map((service, index) => (
              <Reveal as="li" key={service.slug}>
                <Link
                  href={`/hizmetler/${service.slug}/`}
                  className="group grid gap-6 bg-paper px-2 py-10 transition-colors duration-500 hover:bg-sand-100 md:grid-cols-12 md:items-baseline md:gap-10 md:px-8 md:py-12"
                >
                  <span className="font-[family-name:var(--font-playfair)] text-brass-500 md:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="md:col-span-4">
                    <h2 className="text-2xl text-forest-900 md:text-[1.75rem]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-[0.8125rem] uppercase tracking-[0.14em] text-sage-500">
                      {service.duration}
                    </p>
                  </div>

                  <p className="text-[0.9375rem] leading-relaxed text-ink-soft md:col-span-6">
                    {service.summary}
                  </p>

                  <span
                    aria-hidden="true"
                    className="text-brass-500 transition-transform duration-300 group-hover:translate-x-1 md:col-span-1 md:text-right"
                  >
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", href: "/" },
          { name: "Hizmetler", href: "/hizmetler/" },
        ])}
      />
    </>
  );
}
