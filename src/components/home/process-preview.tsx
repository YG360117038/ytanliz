import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";
import { SceneImage } from "@/components/ui/scene-image";
import { processSteps } from "@/content/process";
import { previews } from "@/content/media";

/** BRAND.md §3 — "görünür metodoloji". Rakiplerin göstermediği bölüm budur. */
export function ProcessPreview() {
  return (
    <Section tone="forest">
      <Container size="wide">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                tone="light"
                eyebrow="Süreç"
                title="Nasıl çalıştığımızı baştan bilirsiniz"
                description="Belirsizlik, yüksek bütçeli bir işte en pahalı kalemdir. Beş adımın her birinin ne kadar sürdüğünü ve sonunda elinize ne geçeceğini önceden yazıyoruz."
              />

              <div className="mt-10">
                <TextLink href="/surec/" tone="light">
                  Süreci ayrıntılı okuyun
                </TextLink>
              </div>

              <div className="mt-14 hidden aspect-[3/2] overflow-hidden lg:block">
                <SceneImage
                  src="/images/studyo-saha.jpg"
                  previewSrc={previews.studyo.full}
                  scene="studio"
                  sceneUid="surec-studyo"
                  alt="Bahçede teknik çizim, ölçek cetveli ve taş ile ahşap malzeme numuneleri"
                />
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {processSteps.map((step, index) => (
              <Reveal
                as="li"
                key={step.number}
                delay={index * 70}
                className="border-t border-sand-200/15 py-9 first:border-t-0 first:pt-0"
              >
                <div className="flex gap-6 md:gap-10">
                  <span className="font-[family-name:var(--font-playfair)] text-2xl text-brass-500">
                    {step.number}
                  </span>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                      <h3 className="text-2xl text-sand-100">{step.title}</h3>
                      <span className="text-[0.8125rem] text-sage-400">
                        {step.duration}
                      </span>
                    </div>

                    <p className="mt-4 leading-relaxed text-sage-300">
                      {step.description}
                    </p>

                    <p className="mt-5 text-[0.875rem] text-sand-200/70">
                      <span className="text-brass-400">Elinize geçen: </span>
                      {step.output}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
