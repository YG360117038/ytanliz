/* ------------------------------------------------------------------
   DANIŞMANLIK FORMU SEÇENEKLERİ

   ⚠️ Bütçe aralıklarını kendi fiyat seviyenize göre güncelleyin.
   BRAND.md §11: Bütçe sorusu iki iş yapar — satış ekibinin zamanını
   korur ve ziyaretçiye "burası seçici bir stüdyo" mesajını verir.
   ------------------------------------------------------------------ */

export const projectTypes = [
  { value: "villa", label: "Villa / müstakil ev bahçesi" },
  { value: "site", label: "Site veya ortak alan" },
  { value: "cati", label: "Çatı veya teras bahçesi" },
  { value: "ticari", label: "Otel / ticari alan" },
  { value: "bakim", label: "Yalnızca bakım sözleşmesi" },
  { value: "tasarim", label: "Yalnızca tasarım / proje" },
] as const;

export const budgetRanges = [
  { value: "0-250", label: "250.000 ₺ altı" },
  { value: "250-750", label: "250.000 – 750.000 ₺" },
  { value: "750-1500", label: "750.000 – 1.500.000 ₺" },
  { value: "1500+", label: "1.500.000 ₺ üzeri" },
  { value: "bilmiyorum", label: "Henüz netleşmedi" },
] as const;

export const timelines = [
  { value: "hemen", label: "Mümkün olan en kısa sürede" },
  { value: "3ay", label: "Önümüzdeki 3 ay içinde" },
  { value: "sezon", label: "Gelecek dikim sezonunda" },
  { value: "arastiriyorum", label: "Şimdilik araştırıyorum" },
] as const;
