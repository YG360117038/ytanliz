# Gemi Kumanya — Otomatik Mail Sistemi (Plan)

Durum: **plan aşaması**, onay bekliyor.

## Verilen kararlar

| Konu | Karar |
| --- | --- |
| Yapı | Web paneli + backend |
| Mail | Kendi mail hesabımız (gönderim SMTP, arşiv/bounce IMAP) |
| Veri | Veritabanı, Excel ile içeri aktarım |
| Tetikleme | Hem elle hem zamanlanmış |

## Teknik not: IMAP gönderim yapmaz

IMAP mail **okuma** protokolüdür; gönderimi **SMTP** yapar. İkisi de aynı hesabın parçası
(aynı kullanıcı/şifre, farklı port — tipik olarak IMAP 993, SMTP 465/587). IMAP'in bu projede
iki gerçek işi var:

1. Gönderilen mailin kopyasını **"Gönderilenler" klasörüne yazmak** (Outlook/webmail'de görünsün).
2. Gelen kutusunu izleyip **bounce (geri dönen) mailleri yakalamak** → ilgili gemi otomatik kırmızıya döner.

**Dikkat:** Mail sunucusu Microsoft 365 ise, Microsoft çoğu kurumda kullanıcı adı/şifre ile SMTP
girişini kapattı. O durumda yöneticinin hesap için "Authenticated SMTP" açması ya da OAuth ile
bağlanmamız gerekir. Kendi sunucu / cPanel tipi hosting'de ek bir şey gerekmiyor.

## Uçtan uca akış

1. Excel yükle
2. Kolon eşleştirme (onayla)
3. Veritabanına yaz — IMO no ile eşleştir (upsert)
4. Şablonu her gemi için kişiselleştir
5. SMTP ile gönder + IMAP ile Gönderilenler'e kopyala
6. Durumu logla → satır yeşil/kırmızı

Elle "Gönder" ve zamanlanmış görev **aynı gönderim motorunu** kullanır; davranış birebir aynıdır.

## Renk mantığı

| Renk | Anlam |
| --- | --- |
| 🟢 Yeşil | Sunucu maili kabul etti, geri dönmedi |
| 🟡 Sarı | Sırada / gönderiliyor |
| 🔴 Kırmızı | Hiç denenmedi, hata aldı, adres eksik veya mail geri döndü |

Kırmızının dört ayrı sebebi olabilir; sebep satırda ayrıca yazılır (renk tek başına yetmez).

Renk gemi kaydına yazılmaz — **`email_log`'daki son kaydın durumundan hesaplanır.** Böylece
geçmiş bozulmadan tekrar gönderim yapılabilir ve "bu gemiye ne zaman ne gitti" her zaman cevaplanır.

## Veri modeli

- **companies** — ad/ünvan, vergi dairesi ve no, adres, telefon, yetkili, logo
- **vessels** — gemi adı, **IMO no (benzersiz)**, tip, bayrak, çağrı işareti, şirket, liman, ETA
- **contacts** — gemi/şirket bağlantısı, mail adresi, ad, ünvan, rol (Kime / Bilgi)
- **templates** — şablon adı, konu, gövde (değişkenli), ek dosyalar, dil (TR/EN)
- **send_jobs** — şablon, gemi listesi, tetikleyici (elle/zamanlı), başlangıç–bitiş
- **email_log** — gemi + adres, durum, hata sebebi, gönderim zamanı, message-id, deneme sayısı

### Excel içeri aktarım

- Kolon başlıkları her dosyada aynı olmayabilir → **kolon eşleştirme adımı** (sistem tahmin eder,
  kullanıcı düzeltir, eşleştirme hatırlanır).
- Eşleştirme anahtarı **IMO numarası** (gemi adı değişir, IMO değişmez). IMO yoksa gemi adı + şirket.
- Var olan kayıt güncellenir, yenisi eklenir; kopya gemi oluşmaz.

## Mail şablonu

Konu ve gövdede `{{gemi_adi}}`, `{{imo_no}}`, `{{liman}}`, `{{eta}}`, `{{yetkili_ad}}`,
`{{firma_adi}}`, `{{firma_adres}}`, `{{firma_telefon}}` gibi değişkenler gönderim anında dolar.
Şablon panelden düzenlenir, kod değişikliği gerekmez. TR ve EN sürümleri ayrı tutulabilir.

Gönderimden önce **önizleme** ve **kendine test maili** adımı var.

## Zamanlanmış gönderim

- Kural örneği: "Her Pazartesi 09:00, aktif gemilere haftalık teklif şablonu."
- **Hız sınırı:** mailler aralıklı gider (spam filtresi ve sunucu limiti için).
- **Tekrar denemesi:** geçici hatalarda 3 deneme; sonra satır kırmızı kalır.
- **Çift gönderim koruması:** aynı gemiye aynı şablon aynı gün ikinci kez gitmez.
- **Bildirim:** gönderim sonunda özet mail (kaç yeşil, kaç kırmızı, hangileri).

## Teknoloji önerisi

- **Backend:** Python + FastAPI (Excel, mail, zamanlama kütüphaneleri en olgun burada)
- **Veritabanı:** SQLite ile başla, gerekirse PostgreSQL'e geç
- **Panel:** React + TypeScript (tablo ağırlıklı arayüz)
- **Güvenlik:** mail şifresi repoda değil, sunucudaki ayar dosyasında şifreli; panele giriş; toplu
  gönderim işlemleri loglanır

## Yol haritası

### Faz 1 — Liste ayakta
Gemi listesi panelde renkli görünüyor (henüz mail yok).
- Veritabanı şeması ve kayıt ekranları
- Excel yükleme + kolon eşleştirme + IMO ile birleştirme
- Liste ekranı, sayaçlar, filtreler, arama

### Faz 2 — Mail gidiyor
Elle toplu gönderim çalışıyor, renkler gerçek veriyi gösteriyor.
- SMTP bağlantısı + IMAP ile Gönderilenler kopyası
- Şablon editörü, değişkenler, önizleme, test maili
- Seç–gönder akışı, kuyruk, hız sınırı, tekrar denemesi
- Gönderim logu, satır bazında hata sebebi

### Faz 3 — Kendi kendine çalışıyor
- Zamanlanmış gönderim kuralları
- IMAP ile bounce yakalama → otomatik kırmızı
- Excel'e rapor dışa aktarma, gönderim geçmişi
- Kullanıcı girişi ve yetkiler

## Başlamadan önce netleşmesi gerekenler

1. **Örnek Excel dosyası** — gerçek kolonları görmeden şema doğru kurulamaz
2. **Mailin amacı** — teklif mi, fiyat listesi mi, hatırlatma mı?
3. **Hacim** — günde kaç mail? (hız sınırı ve sunucu limiti buna bağlı)
4. **Mail sunucusu** — Microsoft 365 / kendi sunucu / hosting?
5. **Ek dosya** — olacak mı, herkese aynı mı yoksa gemiye özel mi?
6. **Dil** — TR, EN veya gemiye göre değişken
7. **Kullanıcı sayısı** — tek kişi mi, ekip mi?

1. ve 2. maddeler olmadan da varsayımlarla başlanabilir; örnek Excel gelirse ilk seferde doğru olur.
