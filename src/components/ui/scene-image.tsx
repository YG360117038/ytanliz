import { ResolvedImage } from "@/components/ui/image-placeholder";
import type { SceneVariant } from "@/components/ui/garden-scene";
import { resolveAsset } from "@/lib/assets";

/* SceneImage — SUNUCU BİLEŞENİ.
   Yerel dosyayı build sırasında arar; bulamazsa önizleme adresine,
   o da yüklenemezse illüstrasyona düşer.

   İstemci bileşenlerinde bunun yerine <ResolvedImage> kullanın ve
   çözülmüş yolu sunucudan prop olarak geçirin — `node:fs` asla istemci
   paketine girmemelidir. */
export function SceneImage({
  src,
  previewSrc,
  scene,
  sceneUid,
  sceneDim,
  alt,
  className,
  imageClassName,
  priority,
}: {
  src: string;
  previewSrc?: string;
  scene: SceneVariant;
  sceneUid?: string;
  sceneDim?: "none" | "soft" | "strong";
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <ResolvedImage
      resolvedSrc={resolveAsset(src)}
      previewSrc={previewSrc}
      scene={scene}
      sceneUid={sceneUid}
      sceneDim={sceneDim}
      alt={alt}
      className={className}
      imageClassName={imageClassName}
      priority={priority}
    />
  );
}
