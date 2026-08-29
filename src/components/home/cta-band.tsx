import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SceneImage } from "@/components/ui/scene-image";
import { primaryCta, site } from "@/content/site";
import { previews } from "@/content/media";

export function CtaBand() {
  return (
    <section
      data-tone="dark"
      className="relative isolate overflow-hidden bg-forest-950"
    >
      <div className="absolute inset-0 opacity-45">
        <SceneImage
          src="/images/yasam-aksam.jpg"
          previewSrc={previews.aksam.full}
          scene="evening"
          alt="Akşam saatinde, ağaçların altında ışıklandırılmış uzun bahçe masası"
        />
      </div>
      <div className="absolute inset-0 bg-forest-950/70" />

      <Container size="narrow" className="relative z-10 py-28 text-center md:py-36">
        <p className="eyebrow mb-7">Sonraki adım</p>

        <h2 className="text-[clamp(2.25rem,5vw,3.5rem)] text-sand-100">
          Bahçenizi konuşarak başlayalım
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-sand-200/80">
          İlk görüşmede araziyi birlikte geziyor, nasıl kullanmak istediğinizi
          dinliyoruz. Görüşmenin sonunda elinizde tahmini değil, gerçekçi bir
          bütçe aralığı oluyor.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={primaryCta.href} variant="light">
            {primaryCta.label}
          </Button>
          <Button href={`tel:${site.phoneHref}`} variant="ghost" external>
            {site.phone}
          </Button>
        </div>
      </Container>
    </section>
  );
}
