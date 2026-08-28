import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { faqs } from "@/content/faq";

/** Yerel <details> kullanılır: JavaScript gerektirmez, ekran okuyucularda
 *  doğru çalışır ve statik export'ta hiçbir ek yük getirmez. */
export function FaqSection() {
  return (
    <Section tone="sand">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Sık sorulanlar"
                title="Merak edilenler"
                description="Fiyat sorusundan kaçmıyoruz. Bir işin bütçesini baştan konuşmak, ilerleyen aşamada iki tarafın da vaktini korur."
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            {faqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 50}>
                <details className="group border-b border-forest-900/12">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-8 py-7 text-left [&::-webkit-details-marker]:hidden">
                    <h3 className="text-xl text-forest-900 md:text-[1.375rem]">
                      {faq.question}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1.5 flex h-6 w-6 shrink-0 items-center justify-center text-brass-500 transition-transform duration-300 group-open:rotate-45"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-full w-full"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>

                  <div className="pb-8 pr-12">
                    <p className="leading-relaxed text-ink-soft">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
