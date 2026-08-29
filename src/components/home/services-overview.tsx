import Link from "next/link";
import { TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { services } from "@/content/services";

/* Hizmetler — editoryal satır listesi.

   Üç sütunlu kart ızgarası altı hizmete eşit ağırlık verir ve metni
   kutulara sıkıştırır. Satır düzeni ise okuma yönünü korur, başlıklara
   nefes alacak ölçek bırakır ve süre bilgisini sağda hizalayarak
   taranabilir bir künye sütunu oluşturur. */
export function ServicesOverview() {
  return (
    <Section tone="paper">
      <Container size="wide">
        <div className="flex flex-col gap-10 border-b border-forest-900/15 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5">Hizmetler</p>
            <h2 className="text-4xl text-forest-900 md:text-[3.25rem] md:leading-[1.05]">
              Tasarımdan bakıma,
              <br />
              <em className="font-normal italic text-brass-700">
                tek sözleşme
              </em>
            </h2>
          </div>

          <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">
            Peyzajda en sık görülen sorun tasarım ile uygulamanın farklı
            ellerde olmasıdır: çizimdeki kot tutmaz, bitki türü benzeriyle
            değiştirilir, drenaj atlanır. Zinciri kısa tutuyoruz.
          </p>
        </div>

        <ol>
          {services.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={index * 40}>
              <Link
                href={`/hizmetler/${service.slug}/`}
                className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-5 gap-y-3 border-b border-forest-900/12 py-8 transition-colors duration-500 hover:border-forest-900/40 md:grid-cols-[3.5rem_minmax(0,22rem)_1fr_auto] md:gap-x-10 md:py-10"
              >
                <span className="font-[family-name:var(--font-playfair)] text-sm tabular-nums text-brass-700">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="text-[1.625rem] leading-tight text-forest-900 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:text-[2rem] md:group-hover:translate-x-2">
                  {service.title}
                </h3>

                <p className="col-start-2 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft md:col-start-3">
                  {service.summary}
                </p>

                <span className="col-start-2 flex items-center gap-4 text-[0.75rem] uppercase tracking-[0.14em] text-sage-700 md:col-start-4 md:justify-end">
                  {service.duration}
                  <span
                    aria-hidden="true"
                    className="text-brass-700 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>

        <div className="mt-10">
          <TextLink href="/hizmetler/">Tüm hizmetleri inceleyin</TextLink>
        </div>
      </Container>
    </Section>
  );
}
