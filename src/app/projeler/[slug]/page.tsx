import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/cta-band";
import { ProjectCard } from "@/components/project-card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SceneImage } from "@/components/ui/scene-image";
import { Section } from "@/components/ui/section";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { withResolvedImage } from "@/lib/assets";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.title} — ${project.location}`,
    description: project.summary,
    alternates: { canonical: `/projeler/${project.slug}/` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
      url: `/projeler/${project.slug}/`,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

/** Vaka çalışması şablonu — BRAND.md §3:
 *  sorun → çözüm → malzeme → sonuç. Galeri değil, düşünce göstergesi. */
export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = withResolvedImage(
    projects.filter((item) => item.slug !== project.slug).slice(0, 2),
  );

  const sections = [
    { heading: "Kısıt", body: project.challenge },
    { heading: "Karar", body: project.solution },
    { heading: "Sonuç", body: project.outcome },
  ];

  return (
    <>
      {/* Tam genişlik proje görseli */}
      <section className="relative bg-forest-950 pt-[76px]">
        <div className="aspect-[4/3] w-full md:aspect-[21/9]">
          <SceneImage
            src={project.image}
            previewSrc={project.preview.full}
            scene={project.scene}
            sceneUid={project.slug}
            alt={project.imageAlt}
            priority
          />
        </div>
      </section>

      <section
        data-tone="dark"
        className="bg-forest-900 py-16 text-sand-100 md:py-20"
      >
        <Container size="wide">
          <nav aria-label="Kırıntı navigasyonu" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[0.8125rem] text-sage-400">
              <li>
                <Link href="/" className="hover:text-sand-100">
                  Ana sayfa
                </Link>
              </li>
              <li aria-hidden="true" className="text-sage-600">
                /
              </li>
              <li>
                <Link href="/projeler/" className="hover:text-sand-100">
                  Projeler
                </Link>
              </li>
              <li aria-hidden="true" className="text-sage-600">
                /
              </li>
              <li aria-current="page" className="text-sand-200">
                {project.title}
              </li>
            </ol>
          </nav>

          <p className="eyebrow mb-6">{project.category}</p>

          <h1 className="max-w-4xl text-[clamp(2.25rem,5.5vw,4rem)]">
            {project.title}
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-sage-300">
            {project.summary}
          </p>

          {/* Proje künyesi */}
          <dl className="mt-14 grid grid-cols-2 gap-y-9 border-t border-sand-200/15 pt-10 md:grid-cols-4">
            <div>
              <dt className="text-[0.75rem] uppercase tracking-[0.16em] text-sage-400">
                Konum
              </dt>
              <dd className="mt-2.5 text-sand-100">{project.location}</dd>
            </div>
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[0.75rem] uppercase tracking-[0.16em] text-sage-400">
                  {fact.label}
                </dt>
                <dd className="mt-2.5 text-sand-100">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section tone="paper">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              {sections.map((section, index) => (
                <Reveal
                  key={section.heading}
                  delay={index * 60}
                  className="border-t border-forest-900/12 py-11 first:border-t-0 first:pt-0"
                >
                  <h2 className="eyebrow mb-6">{section.heading}</h2>
                  <p className="text-lg leading-relaxed text-ink-soft">
                    {section.body}
                  </p>
                </Reveal>
              ))}
            </div>

            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <Reveal className="bg-sand-200 p-9 lg:p-11">
                  <h2 className="eyebrow mb-7">Malzeme</h2>
                  <ul className="space-y-3.5">
                    {project.materials.map((material) => (
                      <li
                        key={material}
                        className="flex gap-3.5 text-[0.9375rem] text-ink-soft"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-5 shrink-0 bg-brass-500"
                        />
                        {material}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={80} className="mt-px bg-forest-900 p-9 lg:p-11">
                  <h2 className="eyebrow mb-7">Bitki paleti</h2>
                  <ul className="space-y-3.5">
                    {project.plants.map((plant) => (
                      <li
                        key={plant}
                        className="text-[0.9375rem] italic text-sage-300"
                      >
                        {plant}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-7 border-t border-sand-200/15 pt-6 text-[0.8125rem] leading-relaxed text-sage-400">
                    Projede yazan tür dikilir. Muadili ancak yazılı onayınızla
                    değiştirilir.
                  </p>
                </Reveal>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="sand">
        <Container size="wide">
          <div className="flex items-end justify-between gap-8">
            <h2 className="text-3xl text-forest-900">Diğer projeler</h2>
            <Link
              href="/projeler/"
              className="shrink-0 text-[0.9375rem] text-forest-900"
            >
              <span className="border-b border-brass-500/40 pb-0.5">
                Tümünü görün
              </span>
            </Link>
          </div>

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", href: "/" },
          { name: "Projeler", href: "/projeler/" },
          { name: project.title, href: `/projeler/${project.slug}/` },
        ])}
      />
    </>
  );
}
