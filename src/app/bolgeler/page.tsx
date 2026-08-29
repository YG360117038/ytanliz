import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/home/cta-band";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { regions } from "@/content/regions";
import { site } from "@/content/site";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Hizmet Bölgeleri — Hatay",
  description:
    "Antakya, Defne, İskenderun, Arsuz, Belen, Samandağ, Kırıkhan, Reyhanlı ve Dörtyol çevresinde peyzaj tasarımı ve uygulaması. Her ilçenin toprağı, rüzgârı ve iklimi farklı çözüm ister.",
  alternates: { canonical: "/bolgeler/" },
};

export default function RegionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Hizmet bölgeleri"
        title="Hatay'ın her ilçesi farklı bir bahçe ister"
        description="Amik ovasının ağır killi toprağıyla Samandağ'ın kumlu kıyı toprağı aynı bahçeyi kaldırmaz. İskenderun'da tuz, Belen'de rüzgâr, Reyhanlı'da kuraklık belirleyicidir. Aşağıda çalıştığımız ilçeleri ve her birinde neyin belirleyici olduğunu bulacaksınız."
        breadcrumbs={[
          { name: "Ana sayfa", href: "/" },
          { name: "Bölgeler", href: "/bolgeler/" },
        ]}
      />

      <Section tone="paper">
        <Container size="wide">
          <ol>
            {regions.map((region, index) => (
              <Reveal as="li" key={region.slug} delay={index * 40}>
                <Link
                  href={`/bolgeler/${region.slug}/`}
                  className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-5 gap-y-3 border-b border-forest-900/12 py-8 transition-colors duration-500 hover:border-forest-900/40 md:grid-cols-[3.5rem_minmax(0,20rem)_1fr_auto] md:gap-x-10 md:py-10"
                >
                  <span className="font-[family-name:var(--font-playfair)] text-sm tabular-nums text-brass-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h2 className="text-[1.625rem] leading-tight text-forest-900 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:text-[2rem] md:group-hover:translate-x-2">
                    {region.name}
                  </h2>

                  <p className="col-start-2 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft md:col-start-3">
                    {region.conditions[0].detail}
                  </p>

                  <span
                    aria-hidden="true"
                    className="col-start-2 text-brass-700 transition-transform duration-300 group-hover:translate-x-1 md:col-start-4 md:justify-self-end"
                  >
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>

          <p className="mt-12 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
            Listede olmayan bir ilçeden yazıyorsanız yine de arayın:{" "}
            {site.address.city} genelinde çalışıyoruz, yalnızca saha ziyaretlerinin
            sıklığını baştan planlamamız gerekiyor.
          </p>
        </Container>
      </Section>

      <CtaBand />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", href: "/" },
          { name: "Bölgeler", href: "/bolgeler/" },
        ])}
      />
    </>
  );
}
