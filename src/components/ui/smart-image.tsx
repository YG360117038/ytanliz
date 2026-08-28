"use client";

import { useEffect, useRef, useState } from "react";
import { GardenScene, type SceneVariant } from "@/components/ui/garden-scene";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   SmartImage

   İllüstrasyon her zaman arka planda çizilir; fotoğraf onun üstüne biner
   ve yüklendiğinde yumuşakça belirir. Bunun üç faydası var:

   1. Fotoğraf yüklenemezse (CDN kapalı, ağ engeli, adres değişmiş)
      ziyaretçi kırık görsel ikonu değil, tasarlanmış bir sahne görür.
   2. Yüklenirken boş alan oluşmaz — sayfa hiçbir anda çıplak kalmaz.
   3. Yer değiştirme (layout shift) olmaz.

   `onError` tek başına yeterli değildir: görsel React sayfayı devralmadan
   (hydration) önce hata verirse o olay kaçar. Bu yüzden bağlanma anında
   `naturalWidth` ile durum ayrıca doğrulanır.
   ------------------------------------------------------------------ */
export function SmartImage({
  src,
  alt,
  scene,
  sceneUid,
  sceneDim,
  className,
  imageClassName,
  priority,
}: {
  src: string;
  alt: string;
  scene: SceneVariant;
  sceneUid?: string;
  sceneDim?: "none" | "soft" | "strong";
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">(
    "loading",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || !node.complete) return;

    // Hidrasyondan önce tamamlanmış olabilir: yükseklik sıfırsa yüklenememiştir.
    setStatus(node.naturalWidth > 0 ? "loaded" : "failed");
  }, []);

  return (
    <div
      className={cn("relative h-full w-full overflow-hidden", className)}
      role="img"
      aria-label={alt}
    >
      <GardenScene
        variant={scene}
        uid={sceneUid}
        dim={sceneDim}
        className={cn("absolute inset-0", imageClassName)}
      />

      {status === "failed" ? null : (
        <img
          ref={ref}
          src={src}
          alt=""
          aria-hidden="true"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("failed")}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            status === "loaded" ? "opacity-100" : "opacity-0",
            imageClassName,
          )}
        />
      )}
    </div>
  );
}
