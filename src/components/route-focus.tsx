"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/* Sayfa değişince odağı ana içeriğe taşır.

   Tek sayfa uygulamalarında bağlantıya tıklamak tam sayfa yüklemesi
   yapmadığı için ekran okuyucu kullanıcısının odağı eski sayfanın
   içinde kalır ve yeni sayfanın açıldığını fark etmez (WCAG:
   focus-on-route-change). İlk yüklemede çalışmaz — orada odak zaten
   doğru yerdedir ve müdahale kaydırmayı bozar. */
export function RouteFocus() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    // preventScroll: kaydırma konumunu Next.js kendi yönetir.
    document.getElementById("icerik")?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
