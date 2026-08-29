import { TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SceneImage } from "@/components/ui/scene-image";
import { previews } from "@/content/media";

/* Marka hikâyesi — BRAND.md §1: isim bir hediyedir, güven iddia edilmez
   kanıtlanır.

   Düzen bilinçli olarak asimetriktir: görsel sol kenardan taşar, metin
   paneli onun üstüne biner. Yan yana iki eşit sütun sakin ama sıradan
   durur; bindirme, iki katmanı tek bir kompozisyona bağlar. Bindirme
   yalnızca geniş ekranlarda uygulanır — dar ekranda üst üste yığılır. */
export function Philosophy() {
  return (
    <section className="overflow-hidden bg-paper py-20 md:py-28 lg:py-32">
      <Container size="wide">
        <div className="relative lg:grid lg:grid-cols-12 lg:items-center">
          {/* Görsel — geniş ekranda sol kenardan taşar */}
          <Reveal className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <div className="aspect-[4/5] overflow-hidden md:aspect-[3/2] lg:aspect-[4/5] lg:-ml-[max(0px,calc((100vw-1440px)/2+2.5rem))]">
              <SceneImage
                src="/images/malzeme-detay.jpg"
                previewSrc={previews.malzeme.full}
                scene="material"
                alt="Andezit taş ile ısıl işlem görmüş ahşabın birleşim detayı, aralarında ince yosun bandı"
              />
            </div>
          </Reveal>

          {/* Metin paneli — görselin üstüne binen kum zeminli blok */}
          <Reveal
            delay={120}
            className="relative z-10 -mt-16 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:-ml-16 lg:mt-0"
          >
            <div className="bg-sand-200 p-9 md:p-12 lg:p-14">
              <p className="eyebrow mb-6">Neden bu isim</p>

              <h2 className="text-[2rem] leading-[1.1] text-forest-900 md:text-[2.75rem]">
                Bir bahçe,
                <br />
                <em className="font-normal italic text-brass-700">
                  güven işidir
                </em>
              </h2>

              <div className="mt-7 space-y-5 leading-relaxed text-ink-soft">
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

              <ul className="mt-9 divide-y divide-forest-900/12 border-t border-forest-900/12">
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
                ].map((item, index) => (
                  <li key={item.title} className="flex gap-5 py-5">
                    <span className="font-[family-name:var(--font-playfair)] text-sm tabular-nums text-brass-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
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

              <div className="mt-9">
                <TextLink href="/hakkimizda/">Stüdyoyu tanıyın</TextLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
