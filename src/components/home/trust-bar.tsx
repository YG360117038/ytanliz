import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/content/site";

/** BRAND.md §9 — "Ciddi mi?" sorusunu ekranın hemen üstünde kanıtla karşılar.
 *  Yüksek bütçeli alımda kararı veren şey fiyat değil, kanıttır. */
export function TrustBar() {
  return (
    <section className="border-b border-forest-900/10 bg-sand-200">
      <Container size="wide">
        <dl className="grid grid-cols-2 divide-forest-900/10 md:grid-cols-4 md:divide-x">
          {site.stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 80}
              className="px-2 py-10 text-center md:px-8 md:py-14"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-[family-name:var(--font-playfair)] text-5xl tabular-nums text-forest-900 md:text-6xl">
                  {stat.value}
                  <span className="text-brass-500">{stat.suffix}</span>
                </span>
                <span className="mt-3 block text-[0.8125rem] leading-snug text-ink-soft">
                  {stat.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
