import { ResolvedImage } from "@/components/ui/image-placeholder";
import { resolveAsset } from "@/lib/assets";

/* SceneImage — SUNUCU BİLEŞENİ.
   `public/` içinde fotoğraf varsa onu, yoksa marka yer tutucusunu gösterir.
   Gerçek fotoğraflar geldiğinde tek yapılacak şey dosyayı doğru isimle
   public/images/ içine bırakmaktır; kodda değişiklik gerekmez.

   İstemci bileşenlerinde bunun yerine <ResolvedImage> kullanın ve
   çözülmüş yolu sunucudan prop olarak geçirin. */
export function SceneImage({
  src,
  alt,
  placeholderNote,
  className,
  imageClassName,
  priority,
}: {
  src: string;
  alt: string;
  placeholderNote?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <ResolvedImage
      resolvedSrc={resolveAsset(src)}
      src={src}
      alt={alt}
      note={placeholderNote}
      className={className}
      imageClassName={imageClassName}
      priority={priority}
    />
  );
}
