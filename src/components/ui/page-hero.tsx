import Link from "next/link";
import { Container } from "@/components/ui/container";

/** İç sayfa başlığı. Ana sayfadaki tam ekran hero'nun sakin karşılığı:
 *  koyu zemin, geniş boşluk, kırıntı navigasyonu. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { name: string; href: string }[];
}) {
  return (
    <section
      data-tone="dark"
      className="bg-forest-900 pb-20 pt-36 text-sand-100 md:pb-28 md:pt-44"
    >
      <Container size="wide">
        {breadcrumbs?.length ? (
          <nav aria-label="Kırıntı navigasyonu" className="mb-9">
            <ol className="flex flex-wrap items-center gap-2 text-[0.8125rem] text-sage-400">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-sage-600">
                      /
                    </span>
                  ) : null}
                  {index === breadcrumbs.length - 1 ? (
                    <span aria-current="page" className="text-sand-200">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="transition-colors duration-300 hover:text-sand-100"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        {eyebrow ? <p className="eyebrow mb-6">{eyebrow}</p> : null}

        <h1 className="max-w-4xl text-[clamp(2.5rem,6vw,4.25rem)]">{title}</h1>

        {description ? (
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-sage-300">
            {description}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
