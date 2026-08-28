import type { Metadata } from "next";
import { CtaBand } from "@/components/home/cta-band";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SceneImage } from "@/components/ui/scene-image";
import { Section, SectionHeading } from "@/components/ui/section";
import { processSteps } from "@/content/process";
import { previews } from "@/content/media";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Süreç",
  description:
    "Keşiften teslime beş adım: her adımın süresi ve sonunda elinize geçen belge önceden yazılıdır. Belirsizlik, yüksek bütçeli bir işte en pahalı kalemdir.",
  alternates: { canonical: "/surec/" },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Süreç"
        title="Beş adım, baştan yazılı"
        description="Peyzajda müşteriyi en çok yoran şey işin kendisi değil, ne zaman ne olacağını bilmemektir. Aşağıdaki beş adımın her birinin süresini ve çıktısını sözleşmeden önce paylaşıyoruz."
        breadcrumbs={[
          { name: "Ana sayfa", href: "/" },
          { name: "Süreç", href: "/surec/" },
        ]}
      />

      <Section tone="paper">
        <Container size="wide">
          <ol className="space-y-px bg-forest-900/10">
            {processSteps.map((step, index) => (
              <Reveal as="li" key={step.number}>
                <div className="grid gap-8 bg-paper px-2 py-12 md:grid-cols-12 md:gap-12 md:px-8 md:py-16">
                  <div className="md:col-span-3">
                    <span className="font-[family-name:var(--font-playfair)] text-5xl text-brass-500">
                      {step.number}
                    </span>
                    <p className="mt-4 text-[0.8125rem] uppercase tracking-[0.14em] text-sage-500">
                      {step.duration}
                    </p>
                  </div>

                  <div className="md:col-span-9">
                    <h2 className="text-3xl text-forest-900">{step.title}</h2>
                    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
                      {step.description}
                    </p>
                    <p className="mt-7 inline-flex flex-wrap gap-x-2 bg-sand-200 px-5 py-3 text-[0.9375rem]">
                      <span className="text-sage-500">Elinize geçen:</span>
                      <span className="text-forest-900">{step.output}</span>
                    </p>
                  </div>
                </div>
                {index === processSteps.length - 1 ? null : null}
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="sand">
        <Container size="wide">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Neden bu kadar ayrıntı"
                title="Teslim günü, bir bahçenin en zayıf hâlidir"
                description="Diğer yapı işlerinde teslim en iyi andır; peyzajda değil. Yeni dikilmiş bir bahçe daha kök salmamıştır. Doğru kurgulanmış bir bahçe üçüncü yılında olgunlaşır, bakımsız bırakılan ise iki yılda tanınmaz hâle gelir. Bu yüzden işi teslimde değil, yıllar içinde ölçüyoruz."
              />
            </div>

            <Reveal className="lg:col-span-6">
              <div className="aspect-[3/2] overflow-hidden">
                <SceneImage
                  src="/images/studyo-saha.jpg"
                  previewSrc={previews.studyo.full}
                  scene="studio"
                  alt="Bahçede teknik çizim, ölçek cetveli ve malzeme numuneleri"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana sayfa", href: "/" },
          { name: "Süreç", href: "/surec/" },
        ])}
      />
    </>
  );
}
