import { GardenScene, type SceneVariant } from "@/components/ui/garden-scene";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   ResolvedImage — üç katmanlı görsel sistemi

   1. Yerel dosya varsa doğrudan gösterilir (JavaScript gerekmez).
   2. Yoksa geçici önizleme adresi denenir; yüklenemezse illüstrasyona düşer.
   3. Önizleme adresi de yoksa doğrudan illüstrasyon çizilir.

   Saf sunum bileşenidir: dosya sistemine dokunmaz, bu yüzden hem sunucu
   hem istemci bileşenlerinden kullanılabilir.
   ------------------------------------------------------------------ */
export function ResolvedImage({
  resolvedSrc,
  previewSrc,
  scene,
  sceneUid,
  sceneDim,
  alt,
  className,
  imageClassName,
  priority,
}: {
  /** `public/` içinde bulunan gerçek dosya; yoksa null. */
  resolvedSrc: string | null;
  /** Geçici uzak önizleme adresi. */
  previewSrc?: string;
  /** Görsel hiç yüklenemezse çizilecek sahne. */
  scene: SceneVariant;
  sceneUid?: string;
  /** Üstüne ayrıca perde uygulanan yerlerde sahne karartmasını kapatır. */
  sceneDim?: "none" | "soft" | "strong";
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  if (resolvedSrc) {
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

  if (previewSrc) {
    return (
      <SmartImage
        src={previewSrc}
        alt={alt}
        scene={scene}
        sceneUid={sceneUid}
        sceneDim={sceneDim}
        className={className}
        imageClassName={imageClassName}
        priority={priority}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("h-full w-full overflow-hidden", className)}
    >
      <GardenScene variant={scene} uid={sceneUid} dim={sceneDim} className={imageClassName} />
    </div>
  );
}
