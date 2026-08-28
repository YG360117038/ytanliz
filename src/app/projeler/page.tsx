import type { Metadata } from "next";
import { CtaBand } from "@/components/home/cta-band";
import { ProjectGallery } from "@/components/project-gallery";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/projects";
import { withResolvedImage } from "@/lib/assets";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Villa bahçeleri, çatı terasları, site ortak alanları ve havuz çevresi projelerimiz. Her proje; karşılaşılan sorun, verilen karar ve kullanılan malzemeyle birlikte anlatılıyor.",
  alternates: { canonical: "/projeler/" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projeler"
        title="Her bahçenin bir problemi vardır"
        description="Aşağıdaki projelerin hiçbiri boş arazide başlamadı. Eğim, drenaj, rüzgâr, gölge ya da yük sınırı — her birinin çözülmesi gereken somut bir kısıtı vardı. Anlattığımız şey o kısıt ve verdiğimiz karardır."
        breadcrumbs={[
          { name: "Ana sayfa", href: "/" },
          { name: "Projeler", href: "/projeler/" },
        ]}
      />

      <Section tone="paper">
        <Container size="wide">
          <ProjectGallery projects={withResolvedImage(projects)} />
        </Container>
      </Section>

      <CtaBand />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", href: "/" },
          { name: "Projeler", href: "/projeler/" },
        ])}
      />
    </>
  );
}
