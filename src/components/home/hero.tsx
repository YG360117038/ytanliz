import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SceneImage } from "@/components/ui/scene-image";
import { previews } from "@/content/media";
import { primaryCta, site } from "@/content/site";

/* ------------------------------------------------------------------
   Hero — editoryal kompozisyon

   Ortalanmış başlık + altında paragraf düzeni her sektörde aynı görünür.
   Burada bunun yerine asimetrik bir kurgu var: başlık sola, cömert bir
   ölçekte; destek metni ve eylem çağrısı sağa, alt hizada. Aradaki boşluk
   kompozisyonun parçasıdır.

   Sloganın "güzelleşen" kelimesi italik serifle ayrılır — zamanla değişme
   fikrini taşıyan kelime odur; tipografi cümlenin anlamını tekrarlar.
   ------------------------------------------------------------------ */
export function Hero() {
  return (
    <section
      data-tone="dark"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest-950"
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

      {/* Üst etiket — başlığın hemen altında, ince bir çizgiyle */}
      <Container size="wide" className="relative z-10 pt-32 md:pt-40">
        <div className="flex items-center gap-5">
          <span aria-hidden="true" className="h-px w-12 bg-brass-400/60" />
          <p className="eyebrow">
            {site.address.city} · Peyzaj Mimarlığı Stüdyosu
          </p>
        </div>
      </Container>

      {/* Ana kompozisyon */}
      <Container size="wide" className="relative z-10 flex-1 pb-14 pt-16 md:pb-16">
        <div className="flex h-full flex-col justify-end gap-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h1 className="max-w-[16ch] text-[clamp(3rem,9vw,7.5rem)] leading-[0.94] tracking-[-0.03em] text-sand-100">
            Zamanla{" "}
            <em className="font-normal italic text-brass-400">güzelleşen</em>{" "}
            bahçeler.
          </h1>

          <div className="lg:max-w-sm lg:shrink-0 lg:pb-3">
            <p className="text-lg leading-relaxed text-sand-200/85">
              Projeyi çizen ekip, sahada da aynı ekiptir. Tasarım, uygulama ve
              bakımı tek sözleşmede birleştirir; bahçenizi teslim ettiğimiz gün
              değil, üçüncü yılında da iyi görünecek şekilde kurgularız.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button href={primaryCta.href} variant="light" className="whitespace-nowrap">
                {primaryCta.labelShort}
              </Button>
              <Button href="/projeler/" variant="ghost">
                Projeler
              </Button>
            </div>
          </div>
        </div>
      </Container>

      {/* Künye şeridi — sayfanın alt kenarına oturan ince veri bandı */}
      <div className="relative z-10 border-t border-sand-200/15">
        <Container size="wide">
          <dl className="grid grid-cols-2 divide-x divide-sand-200/12 md:grid-cols-4">
            {[
              { term: "Kuruluş", detail: String(site.foundedYear) },
              { term: "Tamamlanan proje", detail: "240+" },
              { term: "Bitki garantisi", detail: "2 yıl" },
              { term: "Sabit ekip", detail: "9 kişi" },
            ].map((item, index) => (
              <div
                key={item.term}
                className={index === 0 ? "py-5 pr-6" : "px-6 py-5"}
              >
                <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-sage-400">
                  {item.term}
                </dt>
                <dd className="mt-1.5 font-[family-name:var(--font-playfair)] text-xl tabular-nums text-sand-100">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
