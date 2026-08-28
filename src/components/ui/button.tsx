import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[0.9375rem] font-medium tracking-wide transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest-900 text-sand-100 hover:bg-forest-800 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-forest-900/20",
  outline:
    "border border-forest-900/25 text-forest-900 hover:border-forest-900 hover:bg-forest-900 hover:text-sand-100",
  light:
    "bg-sand-100 text-forest-900 hover:bg-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20",
  ghost:
    "border border-sand-100/30 text-sand-100 hover:border-sand-100 hover:bg-sand-100 hover:text-forest-900",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const classes = cn(base, variants[variant], className);

  if (external) {
    return (
      <a href={href} className={classes} rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/** Metin bağlantısı — altı ince pirinç çizgiyle açılan hover. */
export function TextLink({
  href,
  children,
  className,
  tone = "dark",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-[0.9375rem] font-medium",
        tone === "light" ? "text-sand-100" : "text-forest-900",
        className,
      )}
    >
      <span className="border-b border-brass-500/40 pb-0.5 transition-colors duration-300 group-hover:border-brass-500">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="text-brass-500 transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
