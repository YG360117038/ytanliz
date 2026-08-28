/* ------------------------------------------------------------------
   GÖRSEL KAYNAKLARI

   Site üç katmanlı bir görsel sistemi kullanır. Sırayla denenir:

   1. `public/images/` içindeki yerel dosya   ← nihai hedef, en hızlısı
   2. Aşağıdaki `preview` adresi              ← geçici, yapay zekâ ile üretildi
   3. Elle çizilmiş peyzaj illüstrasyonu      ← hiçbir koşulda boş ekran kalmaz

   ⚠️ GEÇİCİ: Aşağıdaki adresler yapay zekâ ile üretilmiş görselleri harici
   bir CDN'den çeker. Yayına almadan önce bu görselleri indirip
   `public/images/` içine koyun (veya gerçek proje fotoğraflarınızı koyun).
   Yerel dosya bulunduğu anda bu adresler otomatik devre dışı kalır.

   Neden geçici: harici CDN'in sürekliliği garanti değildir, görseller
   optimize edilmemiştir ve gerçek işlerinizi göstermezler. Kalıcı bir
   marka, kendi fotoğraflarıyla kurulur — bkz. docs/BRAND.md §8.
   ------------------------------------------------------------------ */

const CDN =
  "https://d8j0ntlcm91z4.cloudfront.net/user_36a3zdSiGMCUZH32J6XrTMbv8dE";

/** `full`: büyük gösterimler (hero, proje detay). `small`: kart ve ızgaralar. */
type Preview = { full: string; small: string };

const preview = (file: string): Preview => ({
  full: `${CDN}/${file}.png`,
  small: `${CDN}/${file}_min.webp`,
});

export const previews = {
  hero: preview("hf_20260828_140150_09ed32be-366f-401c-a369-f36c27315de4"),
  yamacVilla: preview("hf_20260828_140150_31e029c4-e4fc-4bb9-affb-0cb3b1a64489"),
  catiTerasi: preview("hf_20260828_140150_16e728b4-156b-43e8-b149-225ea13b6fb2"),
  havuz: preview("hf_20260828_140150_105c92fb-ab31-4666-a0dc-8c2bf3dd89df"),
  siteOrtakAlan: preview("hf_20260828_140151_a7186303-b920-4087-9cd3-5b97867c4664"),
  icAvlu: preview("hf_20260828_140150_de1af1f5-8e14-422b-91df-1c06980b7d95"),
  studyo: preview("hf_20260828_140150_24b4c3a0-4329-4b8f-8abf-4d019efedd4c"),
  malzeme: preview("hf_20260828_140150_ce5588a3-0c3c-4959-a3da-dea3c749592f"),
  aksam: preview("hf_20260828_140150_ca5d7ea6-d976-42eb-8323-1948453c6eed"),
} as const;
