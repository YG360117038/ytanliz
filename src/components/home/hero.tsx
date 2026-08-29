import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SceneImage } from "@/components/ui/scene-image";
import { primaryCta, site } from "@/content/site";
import { previews } from "@/content/media";

export function Hero() {
  return (
    <section
      data-tone="dark"
      className="relative flex min-h-[92svh] items-end overflow-hidden bg-forest-950"
    >
      <div className="absolute inset-0">
        <SceneImage
          src="/images/hero-ana.jpg"
          previewSrc={previews.hero.full}
          scene="hero"
          sceneDim="none"
          alt="Altın saatte, teraslanmış ve olgun ağaçlarla düzenlenmiş geniş villa bahçesi"
          priority
        />
        <div className="scrim absolute inset-0" />
      </div>

      <Container size="wide" className="relative z-10 pb-20 pt-40 md:pb-28">
        <div className="max-w-3xl">
          <p className="eyebrow mb-7">
            {site.address.city} · Peyzaj Mimarlığı Stüdyosu
          </p>

          <h1 className="text-[clamp(2.75rem,7vw,5.25rem)] text-sand-100">
            {site.tagline}
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-sand-200/85 md:text-xl">
            Projeyi çizen ekip, sahada da aynı ekiptir. Tasarım, uygulama ve
            bakımı tek sözleşmede birleştirir; bahçenizi teslim ettiğimiz gün
            değil, üçüncü yılında da iyi görünecek şekilde kurgularız.
          </p>

          <div className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href={primaryCta.href} variant="light">
              {primaryCta.label}
            </Button>
            <Button href="/projeler/" variant="ghost">
              Projeleri inceleyin
            </Button>
          </div>
        </div>
      </Container>

      {/* İnce kaydırma göstergesi */}
      <div
        aria-hidden="true"
        className="absolute bottom-9 right-8 hidden items-center gap-3 text-[0.7rem] uppercase tracking-[0.2em] text-sand-200/50 lg:flex"
      >
        <span>Kaydırın</span>
        <span className="h-px w-12 bg-sand-200/30" />
      </div>
    </section>
  );
}
