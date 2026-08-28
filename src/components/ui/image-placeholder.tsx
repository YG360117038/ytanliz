import { cn } from "@/lib/utils";

/** Fotoğraf henüz yokken çizilen, marka paletinde tasarlanmış zemin.
 *  Saf sunum bileşeni — dosya sistemine dokunmaz, her yerde kullanılabilir. */
export function ImagePlaceholder({
  alt,
  note,
  src,
  className,
}: {
  alt: string;
  note?: string;
  src?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative h-full w-full overflow-hidden bg-forest-900",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1200 800"
      >
        <defs>
          <linearGradient id="gp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2C4033" />
            <stop offset="100%" stopColor="#131C16" />
          </linearGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#gp-sky)" />
        <circle cx="930" cy="190" r="70" fill="#A98B5C" opacity="0.16" />
        <path
          d="M0 560 C 220 500, 360 600, 620 545 S 1000 470, 1200 520 L1200 800 L0 800 Z"
          fill="#3D5544"
          opacity="0.75"
        />
        <path
          d="M0 650 C 260 600, 430 690, 700 640 S 1030 585, 1200 625 L1200 800 L0 800 Z"
          fill="#556349"
          opacity="0.7"
        />
        <path
          d="M0 735 C 300 700, 500 760, 780 725 S 1060 690, 1200 715 L1200 800 L0 800 Z"
          fill="#6B7C63"
          opacity="0.55"
        />
      </svg>

      <div className="relative flex h-full w-full flex-col items-center justify-center px-8 text-center">
        <span className="mb-3 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-brass-400">
          Fotoğraf bekleniyor
        </span>
        <span className="max-w-sm text-sm leading-relaxed text-sand-200/85">
          {note ?? alt}
        </span>
        {src ? (
          <code className="mt-4 rounded-full bg-black/25 px-3 py-1 text-[0.7rem] text-sage-300">
            public{src}
          </code>
        ) : null}
      </div>
    </div>
  );
}

/** Çözülmüş bir görsel yolunu render eder; yoksa yer tutucuya düşer.
 *  Saf sunum bileşeni olduğu için istemci bileşenlerinden de kullanılabilir. */
export function ResolvedImage({
  resolvedSrc,
  src,
  alt,
  note,
  className,
  imageClassName,
  priority,
}: {
  resolvedSrc: string | null;
  src: string;
  alt: string;
  note?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  if (!resolvedSrc) {
    return <ImagePlaceholder alt={alt} note={note} src={src} className={className} />;
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={cn("h-full w-full object-cover", imageClassName, className)}
    />
  );
}
