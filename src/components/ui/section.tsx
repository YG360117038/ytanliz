import { cn } from "@/lib/utils";

/** Cömert bölüm ritmi — BRAND.md §7: boşluk premium'un en ucuz malzemesidir. */
export function Section({
  children,
  className,
  tone = "paper",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "paper" | "sand" | "forest";
  id?: string;
}) {
  return (
    <section
      id={id}
      // Koyu bölümler kendini işaretler; .eyebrow rengi buna göre değişir.
      data-tone={tone === "forest" ? "dark" : undefined}
      className={cn(
        "py-20 md:py-28 lg:py-32",
        tone === "paper" && "bg-paper text-ink",
        tone === "sand" && "bg-sand-200 text-ink",
        tone === "forest" && "bg-forest-900 text-sand-100",
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Bölüm başlığı bloğu — etiket + başlık + açıklama. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow mb-5">{eyebrow}</p> : null}
      <h2
        className={cn(
          "text-4xl md:text-5xl",
          tone === "light" ? "text-sand-100" : "text-forest-900",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-6 text-lg leading-relaxed",
            tone === "light" ? "text-sage-300" : "text-ink-soft",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
