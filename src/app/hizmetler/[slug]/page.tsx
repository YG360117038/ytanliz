import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/cta-band";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getService, services } from "@/content/services";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { site } from "@/content/site";

type Params = { slug: string };

/** Statik export için tüm hizmet sayfaları build sırasında üretilir. */
export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/hizmetler/${service.slug}/` },
    openGraph: {
      title: `${service.title} — ${site.name}`,
      description: service.summary,
      url: `/hizmetler/${service.slug}/`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow="Hizmet"
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          { name: "Ana sayfa", href: "/" },
          { name: "Hizmetler", href: "/hizmetler/" },
          { name: service.title, href: `/hizmetler/${service.slug}/` },
        ]}
      />

      <Section tone="paper">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xl leading-relaxed text-ink md:text-[1.375rem]">
                  {service.intro}
                </p>
              </Reveal>

              <Reveal className="mt-14">
                <h2 className="text-3xl text-forest-900">Kapsam</h2>
                <ul className="mt-8 space-y-4">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-3 h-px w-6 shrink-0 bg-brass-500"
                      />
                      <span className="text-ink-soft">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Künye — somut veriler premium algının temelidir */}
            <aside className="lg:col-span-5">
              <Reveal className="bg-sand-200 p-9 lg:sticky lg:top-32 lg:p-11">
                <h2 className="eyebrow mb-8">Künye</h2>

                <dl className="space-y-7">
                  <div>
                    <dt className="text-[0.8125rem] uppercase tracking-[0.14em] text-sage-500">
                      Tipik süre
                    </dt>
                    <dd className="mt-2 font-[family-name:var(--font-playfair)] text-2xl text-forest-900">
                      {service.duration}
                    </dd>
                  </div>

                  <div className="border-t border-forest-900/12 pt-7">
                    <dt className="text-[0.8125rem] uppercase tracking-[0.14em] text-sage-500">
                      Kimler için uygun
                    </dt>
                    <dd className="mt-3 leading-relaxed text-ink-soft">
                      {service.suitedFor}
                    </dd>
                  </div>
                </dl>

                <Link
                  href="/iletisim/"
                  className="mt-9 flex w-full items-center justify-center rounded-full bg-forest-900 px-7 py-4 text-[0.9375rem] text-sand-100 transition-colors duration-300 hover:bg-forest-800"
                >
                  Bu hizmet için görüşme planlayın
                </Link>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="sand">
        <Container size="wide">
          <h2 className="text-3xl text-forest-900">Diğer hizmetler</h2>

          <ul className="mt-10 grid gap-px bg-forest-900/10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/hizmetler/${item.slug}/`}
                  className="group flex h-full flex-col bg-sand-200 p-8 transition-colors duration-500 hover:bg-sand-100"
                >
                  <h3 className="text-xl text-forest-900">{item.title}</h3>
                  <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {item.summary}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-6 text-brass-500 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", href: "/" },
          { name: "Hizmetler", href: "/hizmetler/" },
          { name: service.title, href: `/hizmetler/${service.slug}/` },
        ])}
      />
    </>
  );
}
