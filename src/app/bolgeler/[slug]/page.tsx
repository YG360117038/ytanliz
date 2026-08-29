import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/cta-band";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getRegion, regions } from "@/content/regions";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbJsonLd, JsonLd, regionServiceJsonLd } from "@/lib/jsonld";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return regions.map((region) => ({ slug: region.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) return {};

  return {
    title: region.title,
    description: region.metaDescription,
    alternates: { canonical: `/bolgeler/${region.slug}/` },
    openGraph: {
      title: `${region.title} — ${site.name}`,
      description: region.metaDescription,
      url: `/bolgeler/${region.slug}/`,
    },
  };
}

export default async function RegionPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();

  const others = regions.filter((item) => item.slug !== region.slug);

  return (
    <>
      <PageHero
        eyebrow={`${site.address.city} · Hizmet bölgesi`}
        title={region.title}
        description={region.intro}
        breadcrumbs={[
          { name: "Ana sayfa", href: "/" },
          { name: "Bölgeler", href: "/bolgeler/" },
          { name: region.name, href: `/bolgeler/${region.slug}/` },
        ]}
      />

      {/* Bölgeyi belirleyen koşullar */}
      <Section tone="paper">
        <Container size="wide">
          <p className="eyebrow mb-8">
            {region.name}&apos;da neyi hesaba katıyoruz
          </p>

          <dl className="grid gap-px bg-forest-900/12 md:grid-cols-3">
            {region.conditions.map((condition, index) => (
              <Reveal key={condition.label} delay={index * 80}>
                <div className="h-full bg-paper p-8 lg:p-10">
                  <dt className="flex items-baseline gap-4">
                    <span className="font-[family-name:var(--font-playfair)] text-sm tabular-nums text-brass-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-2xl text-forest-900">
                      {condition.label}
                    </span>
                  </dt>
                  <dd className="mt-4 leading-relaxed text-ink-soft">
                    {condition.detail}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>

          {/* Bölgeye özgü teknik not */}
          <Reveal className="mt-14 border-l-2 border-brass-700 bg-sand-200 px-8 py-7 lg:px-10">
            <p className="eyebrow mb-4">Sahadan not</p>
            <p className="max-w-3xl text-lg leading-relaxed text-forest-900">
              {region.note}
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Tipik işler ve bitki paleti */}
      <Section tone="sand">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              <h2 className="text-3xl text-forest-900 md:text-4xl">
                {region.name}&apos;da en sık yaptığımız işler
              </h2>

              <ol className="mt-9">
                {region.typicalWork.map((work, index) => (
                  <li
                    key={work}
                    className="flex gap-5 border-b border-forest-900/12 py-5"
                  >
                    <span className="font-[family-name:var(--font-playfair)] text-sm tabular-nums text-brass-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-ink">{work}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-10">
                <p className="mb-4 text-[0.8125rem] uppercase tracking-[0.14em] text-sage-700">
                  İlgili hizmetler
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {services.slice(0, 4).map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/hizmetler/${service.slug}/`}
                        className="inline-flex rounded-full border border-forest-900/20 px-5 py-2.5 text-[0.875rem] text-forest-900 transition-colors duration-300 hover:border-forest-900 hover:bg-forest-900 hover:text-sand-100"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="bg-forest-900 p-9 lg:sticky lg:top-32 lg:p-11" data-tone="dark">
                <h2 className="eyebrow mb-7">
                  {region.name} koşullarında tutunan türler
                </h2>
                <ul className="space-y-3.5">
                  {region.plants.map((plant) => (
                    <li
                      key={plant}
                      className="text-[0.9375rem] italic text-sage-300"
                    >
                      {plant}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t border-sand-200/15 pt-6 text-[0.8125rem] leading-relaxed text-sage-400">
                  Bu liste bölgenin genel koşullarına göredir. Nihai palet, her
                  parselin kendi toprak analizi ve güneşlenme etüdünden sonra
                  belirlenir.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Diğer bölgeler — iç bağlantı ağı */}
      <Section tone="paper">
        <Container size="wide">
          <h2 className="text-3xl text-forest-900">Diğer hizmet bölgeleri</h2>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/bolgeler/${item.slug}/`}
                  className="inline-flex rounded-full border border-forest-900/20 px-5 py-2.5 text-[0.875rem] text-forest-900 transition-colors duration-300 hover:border-forest-900 hover:bg-forest-900 hover:text-sand-100"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand />

      <JsonLd data={regionServiceJsonLd(region)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", href: "/" },
          { name: "Bölgeler", href: "/bolgeler/" },
          { name: region.name, href: `/bolgeler/${region.slug}/` },
        ])}
      />
    </>
  );
}
