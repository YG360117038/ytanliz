import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects } from "@/content/projects";
import { withResolvedImage } from "@/lib/assets";

export function FeaturedWork() {
  // Görseller sunucuda çözülür; kartlar saf sunum bileşenidir.
  const [lead, ...rest] = withResolvedImage(featuredProjects);

  return (
    <Section tone="sand">
      <Container size="wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Seçili işler"
            title="Galeri değil, vaka çalışması"
            description="Her projede karşılaştığımız sorunu, verdiğimiz kararı ve kullandığımız malzemeyi yazıyoruz. Bir bahçeyi gerçekten anlatan şey fotoğrafı değil, arkasındaki düşüncedir."
          />
          <TextLink href="/projeler/" className="shrink-0">
            Tüm projeler
          </TextLink>
        </div>

        {lead ? (
          <Reveal className="mt-16">
            <ProjectCard project={lead} size="large" />
          </Reveal>
        ) : null}

        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {rest.map((project, index) => (
            <Reveal key={project.slug} delay={index * 100}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
