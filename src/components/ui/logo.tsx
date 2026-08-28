import { cn } from "@/lib/utils";

/** Kelime markası. Marka adının "güven" anlamını taşıyan yapısını
 *  bozmamak için tek satırda, ince harf aralığıyla kurulur.
 *  İşaret: bir yaprak damarı — sadeliği premium algıyı korur. */
export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5",
        tone === "light" ? "text-sand-100" : "text-forest-900",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6 shrink-0"
        fill="none"
      >
        <path
          d="M12 22C12 22 12 14.5 12 11C12 6 16.5 2.5 21 2C21 2 21.5 9 17.5 12.5C15 14.7 12 15 12 15"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 22C12 22 12 17.5 10.5 15C8.5 11.5 4 11 3 11C3 11 3.5 16.5 7 18.5C9 19.6 12 19.5 12 19.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        />
      </svg>
      <span className="font-[family-name:var(--font-playfair)] text-[1.35rem] leading-none tracking-tight">
        Güven
        <span className="ml-1.5 font-[family-name:var(--font-inter)] text-[0.7rem] font-medium uppercase tracking-[0.22em] opacity-70">
          Peyzaj
        </span>
      </span>
    </span>
  );
}
