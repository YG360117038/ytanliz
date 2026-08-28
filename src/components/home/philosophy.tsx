import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SceneImage } from "@/components/ui/scene-image";
import { TextLink } from "@/components/ui/button";

/** Marka hikâyesi. BRAND.md §1 — isim bir hediyedir:
 *  güven iddia edilmez, kanıtlanır. Bu bölüm o iddiayı üstlenir. */
export function Philosophy() {
  return (
    <section className="bg-paper py-20 md:py-28 lg:py-32">
      <Container size="wide">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <div className="aspect-[4/5] overflow-hidden md:aspect-[4/3] lg:aspect-[4/5]">
              <SceneImage
                src="/images/malzeme-detay.jpg"
                alt="Andezit taş ile ısıl işlem görmüş ahşabın birleşim detayı, aralarında ince yosun bandı"
                placeholderNote="Malzeme makrosu: andezit taş ve ısıl işlem görmüş ahşap birleşimi, yosun ve su damlaları. 4:5 veya 4:3."
              />
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow mb-7">Neden bu isim</p>

              <h2 className="text-4xl text-forest-900 md:text-[3.25rem]">
                Bir bahçe, güven işidir
              </h2>

              <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft">
                <p>
                  Peyzaj, çoğu ev sahibinin hayatında yalnızca bir kez vereceği
                  bir karardır. Görmediğiniz bir şeyin parasını, bitmesi aylar
                  sürecek bir iş için, size ancak sonunda ne olduğunu gösterecek
                  bir ekibe ödersiniz.
                </p>
                <p>
                  Bu yüzden bu işte satılan asıl şey tasarım değil,{" "}
                  <span className="text-forest-900">
                    söylenenin yapılacağına duyulan güvendir.
                  </span>{" "}
                  Adımızı taşıyan iddia budur — ve iddia edilerek değil, ancak
                  yazıya dökülerek kanıtlanır.
                </p>
              </div>

              <ul className="mt-11 space-y-5">
                {[
                  {
                    title: "Bütçe baştan yazılır",
                    body: "Metraj ve kalem bazında tablo verilir. Sonradan kalem eklenmez.",
                  },
                  {
                    title: "Bitki listesi türle belirtilir",
                    body: "Projede yazan tür dikilir; muadili ancak yazılı onayınızla değişir.",
                  },
                  {
                    title: "İki yıl bitki garantisi",
                    body: "Bakım talimatına uyulduğu sürece kaybedilen bitki yenilenir.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-7 shrink-0 bg-brass-500"
                    />
                    <div>
                      <span className="block font-medium text-forest-900">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] text-ink-soft">
                        {item.body}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-11">
                <TextLink href="/hakkimizda/">Stüdyoyu tanıyın</TextLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
