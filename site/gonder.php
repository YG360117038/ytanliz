<?php
/* =========================================================================
   gonder.php — iletişim formu alıcısı
   -------------------------------------------------------------------------
   Ana sayfadaki #iletisim paneli buraya POST eder. ALAN ADLARI mevcut
   formdakilerle birebir aynıdır, değiştirmeyin:

     projectType  villa | site | cati | ticari | bakim | tasarim
     area         serbest metin (yaklaşık m²)
     district     serbest metin (ilçe)
     budget       0-250 | 250-750 | 750-1500 | 1500+ | bilmiyorum
     timeline     hemen | 3ay | sezon | arastiriyorum
     name         ad soyad                      (zorunlu)
     phone        telefon                       (phone veya email'den biri zorunlu)
     email        e-posta                       (phone veya email'den biri zorunlu)
     notes        serbest metin
     consent      "on" / "1"                    (zorunlu — KVKK aydınlatma onayı)
     website      TUZAK ALAN: insan doldurmaz, bot doldurur. Doluysa sessizce
                  başarı döndürürüz; bot tekrar denemesin.
     ts           formun açıldığı an (ms). 3 saniyeden kısa gönderim bottur.
                  Alanın KENDİSİ zorunludur (formda hidden olarak durur).
                  Hiç gönderilmezse bot sayılır. JS kapalıyken tarayıcı alanı
                  boş gönderir; o durumda süre ölçülemez, gönderim kabul edilir.
     donus        gönderim sonrası dönülecek yol. Yalnızca $DONUS_BEYAZ
                  listesindeki değerler kabul edilir (açık yönlendirme olmasın).

   YANIT BİÇİMİ
   - fetch/XHR ile gelirse (X-Requested-With: fetch veya Accept: application/json):
       {"ok":true,"mesaj":"..."}                                  HTTP 200
       {"ok":false,"hata":"alan","mesaj":"..."}                   HTTP 200
     Sayfa HTTP kodunu değil, "ok" alanını okur. Böylece sunucu hatası
     formu kilitlemez.
   - Düz form gönderimi (JS kapalı) ise 303 ile geri yönlendirir:
       /iletisim/?durum=ok     ya da     /?durum=hata&alan=name#iletisim
     Sorgu dizesi FRAGMENTTEN ÖNCE gelir; aksi hâlde tarayıcıda
     location.search boş kalır ve sayfa durumu okuyamaz.

   KURULUM
   - $ALICI adresini kendi adresinizle değiştirin.
   - $TUZ değerini rastgele bir dizeyle değiştirin (geçici dosya adları
     bundan türer; komşu hesaplar hangi IP'nin forma başvurduğunu
     dosya adından okuyamasın diye).
   - mail() çalışmazsa — ve YALNIZCA o zaman — gönderi $KAYIT dosyasına
     yazılır, dosya 0600'e çekilir. Bu dosyayı web kökünün dışında tutun;
     içinde ad, telefon, e-posta ve serbest not düz metin durur.
   ========================================================================= */

/* Uyarı/bildirim metni yanıtın önüne düşerse JSON bozulur, sayfa "Bağlantı
   kurulamadı" der. Çıktıyı tamponla, hata metnini ekrana basma. */
ini_set('display_errors', '0');
ini_set('log_errors', '1');
if (function_exists('ob_start')) ob_start();

/* ---- AYARLAR ---------------------------------------------------------- */

$ALICI       = 'studyo@guvenpeyzaj.com';        // ← talepler buraya düşer
$GONDEREN    = 'site@guvenpeyzaj.com';          // ← alan adınızdan bir adres olmalı
$KONU_ONEKI  = 'Güven Peyzaj — tasarım görüşmesi talebi';
$KAYIT       = __DIR__ . '/../gonderiler.log';  // web kökünün DIŞI tercih edilir
$KAYIT_TAVAN = 2 * 1024 * 1024;                 // 2 MB aşılınca .1 olarak döndür
$LIMIT_SN    = 30;                              // aynı IP'den asgari aralık
$EN_AZ_SN    = 3;                               // formun ekranda kalması gereken süre
$TUZ         = 'guven-peyzaj-ol2h-degistirin';  // ← rastgele bir dizeyle değiştirin

// Formun dönebileceği yollar. Listede olmayan her değer /iletisim/ olur.
$DONUS_BEYAZ = ['/', '/#iletisim', '/iletisim/'];

/* ---- İSTEK TİPİ -------------------------------------------------------- */

$xhr = (
    (isset($_SERVER['HTTP_X_REQUESTED_WITH']) && is_string($_SERVER['HTTP_X_REQUESTED_WITH']) && stripos($_SERVER['HTTP_X_REQUESTED_WITH'], 'fetch') !== false) ||
    (isset($_SERVER['HTTP_ACCEPT']) && is_string($_SERVER['HTTP_ACCEPT']) && stripos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false)
);

/* Sorguyu fragmentten ÖNCE yerleştirir: "/#iletisim" + durum=ok artık
   "/?durum=ok#iletisim" olur, "/#iletisim?durum=ok" değil. */
function donus_url(string $donus, string $sorgu): string {
    $yol    = $donus !== '' ? $donus : '/';
    $parca  = '';
    $kanca  = strpos($yol, '#');
    if ($kanca !== false) {
        $parca = substr($yol, $kanca);        // "#iletisim"
        $yol   = substr($yol, 0, $kanca);     // "/"
    }
    if ($yol === '') $yol = '/';
    if ($sorgu === '') return $yol . $parca;
    $ayrac = (strpos($yol, '?') !== false) ? '&' : '?';
    return $yol . $ayrac . $sorgu . $parca;
}

function bitir(bool $ok, string $mesaj, string $alan = '', string $donus = '/iletisim/'): void {
    global $xhr;
    // Tamponda birikmiş ne varsa (uyarı, boşluk) at; yanıt temiz çıksın.
    $kat = 0;
    while (function_exists('ob_get_level') && ob_get_level() > 0 && $kat < 20) { @ob_end_clean(); $kat++; }
    if ($xhr) {
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        $g = ['ok' => $ok, 'mesaj' => $mesaj];
        if (!$ok && $alan !== '') $g['hata'] = $alan;
        echo json_encode($g, JSON_UNESCAPED_UNICODE);
        exit;
    }
    $sorgu = $ok ? 'durum=ok' : ('durum=hata' . ($alan !== '' ? '&alan=' . rawurlencode($alan) : ''));
    header('Location: ' . donus_url($donus, $sorgu), true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    bitir(false, 'Bu adres yalnızca form gönderimi kabul eder.', 'yontem');
}

/* Formun geldiği sayfaya geri dönebilmek için: ana sayfadan geldiyse panele.
   Beyaz liste dışına çıkmıyoruz — "//baska-site/" gibi değerler tarayıcıda
   KAYNAK DEĞİŞTİRİR, yani açık yönlendirme olur. Listeye yeni bir yol
   eklerseniz aşağıdaki biçim denetimi ikinci bir emniyettir:
     - tek "/" ile başlar, "//" ile başlamaz
     - ters eğik çizgi (\) içermez
     - "\z" ile biter; "$" PHP'de sondaki satır sonunu da eşler, başlık
       bölme (header splitting) kapısı açık kalırdı */
$donus = '/iletisim/';
$ref   = $_POST['donus'] ?? '';
if (is_string($ref) && $ref !== '' && strlen($ref) <= 120
    && in_array($ref, $DONUS_BEYAZ, true)
    && preg_match('#^/(?!/)[a-z0-9/_\-]*(\#[a-z\-]+)?\z#i', $ref)) {
    $donus = $ref;
}

/* ---- KAYNAK DENETİMİ (ucuz CSRF kapaması) ------------------------------ */

/* Jeton altyapısı kurmadan: isteğin kendi alan adımızdan geldiğini
   Origin/Referer ile doğrula. Uyuşmazsa SESSİZ başarı — bot neyin
   elendiğini öğrenmesin. Başlık hiç yoksa (gizlilik eklentileri siler)
   denetim atlanır; HTTP_HOST yoksa da atlanır. */
$kendiHost = isset($_SERVER['HTTP_HOST']) && is_string($_SERVER['HTTP_HOST'])
           ? strtolower($_SERVER['HTTP_HOST']) : '';
if ($kendiHost !== '') {
    $kaynak = '';
    foreach (['HTTP_ORIGIN', 'HTTP_REFERER'] as $b) {
        if (isset($_SERVER[$b]) && is_string($_SERVER[$b]) && $_SERVER[$b] !== '') { $kaynak = $_SERVER[$b]; break; }
    }
    if ($kaynak !== '' && $kaynak !== 'null') {
        $kh = strtolower((string) parse_url($kaynak, PHP_URL_HOST));
        $kp = parse_url($kaynak, PHP_URL_PORT);
        if ($kp) $kh .= ':' . $kp;
        if ($kh === '' || $kh !== $kendiHost) {
            bitir(true, 'Talebiniz alındı.', '', $donus);
        }
    }
}

/* ---- BOT ELEMELERİ ----------------------------------------------------- */

// 1) Tuzak alan. Dolduysa bot. Başarı döndür ki tekrar denemesin.
$tuzak = $_POST['website'] ?? '';
if (!is_string($tuzak) || trim($tuzak) !== '') {
    bitir(true, 'Talebiniz alındı.', '', $donus);
}

// 2) Zamanlama. Alan zorunlu; geçersiz, gelecekten gelen ya da 3 saniyeden
//    kısa süren gönderim bottur. (Alan boş gelirse JS kapalıdır; süre
//    ölçülemez, gönderim kabul edilir.)
if (!array_key_exists('ts', $_POST) || !is_string($_POST['ts'])) {
    bitir(true, 'Talebiniz alındı.', '', $donus);          // alanı hiç göndermeyen = bot
}
$tsHam = trim($_POST['ts']);
if ($tsHam !== '') {
    if (!preg_match('/^[0-9]{1,16}\z/', $tsHam)) {
        bitir(true, 'Talebiniz alındı.', '', $donus);      // sayı değil = bot
    }
    $ts      = (int) $tsHam;
    $simdiMs = (int) round(microtime(true) * 1000);
    if ($ts <= 0 || $ts > $simdiMs + 5000) {
        bitir(true, 'Talebiniz alındı.', '', $donus);      // gelecekten = bot
    }
    if (($simdiMs - $ts) / 1000 < $EN_AZ_SN) {
        bitir(true, 'Talebiniz alındı.', '', $donus);      // çok hızlı = bot
    }
}

// 3) Aynı IP'den arka arkaya gönderim.
//    Dosya adı md5(IP) olamaz: paylaşımlı hostingde komşu hesap /tmp'yi
//    listeleyip "şu IP forma başvurmuş mu" diye sorabiliyordu. Siteye özgü
//    tuzdan HMAC türetiyoruz. /tmp yazılamıyorsa hız sınırı ATLANIR —
//    kilit dosyası web kökünün içine düşmesin.
$ip    = (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
$tmp   = sys_get_temp_dir();
$tmpOk = (is_string($tmp) && $tmp !== '' && is_dir($tmp) && is_writable($tmp));
$kilit = '';
if ($tmpOk) {
    $dizin = rtrim($tmp, '/\\');
    $kilit = $dizin . DIRECTORY_SEPARATOR
           . 'gp-form-' . substr(hash_hmac('sha256', $ip, $TUZ), 0, 24) . '.lock';
    if (is_file($kilit) && (time() - (int) @filemtime($kilit)) < $LIMIT_SN) {
        bitir(false, 'Az önce bir talep aldık. Lütfen yarım dakika sonra tekrar deneyin.', 'hiz', $donus);
    }
    // Birikmiş eski kilitleri ara sıra süpür (ortalama 20 gönderimde bir).
    if (random_int(1, 20) === 1) {
        foreach ((array) glob($dizin . DIRECTORY_SEPARATOR . 'gp-form-*.lock') as $eski) {
            if (is_string($eski) && (time() - (int) @filemtime($eski)) > 3600) @unlink($eski);
        }
    }
}
/* DİKKAT: kilit işareti burada DEĞİL, doğrulama bittikten sonra atılır.
   Yoksa "a@b" yazıp hata alan ziyaretçi, düzeltip gönderdiğinde 30 saniyelik
   duvara çarpıyor ve talebi kayboluyordu. */

/* ---- ALANLARI OKU ------------------------------------------------------ */

function al(string $ad, int $enfazla = 2000): string {
    $d = $_POST[$ad] ?? '';
    if (!is_string($d)) return '';
    $d = str_replace(["\r\n", "\r"], "\n", trim($d));
    // Başlık enjeksiyonu: tek satırlık alanlarda satır sonu olmaz.
    if ($ad !== 'notes') $d = str_replace("\n", ' ', $d);
    return mb_substr($d, 0, $enfazla, 'UTF-8');
}

$projectType = al('projectType', 40);
$area        = al('area', 40);
$district    = al('district', 80);
$budget      = al('budget', 40);
$timeline    = al('timeline', 40);
$ad          = al('name', 120);
$tel         = al('phone', 40);
$eposta      = al('email', 160);
$notlar      = al('notes', 4000);
// Dizi gelirse (string) cast'i PHP uyarısı üretip JSON'u bozuyordu.
$onayHam     = $_POST['consent'] ?? null;
$onay        = is_string($onayHam) && in_array($onayHam, ['on', '1', 'true', 'evet'], true);

/* ---- DOĞRULAMA (istemci kurallarının aynısı) --------------------------- */

$PROJE  = ['villa', 'site', 'cati', 'ticari', 'bakim', 'tasarim'];
$BUTCE  = ['0-250', '250-750', '750-1500', '1500+', 'bilmiyorum'];
$ZAMAN  = ['hemen', '3ay', 'sezon', 'arastiriyorum'];

if ($projectType !== '' && !in_array($projectType, $PROJE, true)) $projectType = '';
if ($budget      !== '' && !in_array($budget, $BUTCE, true))      $budget = '';
if ($timeline    !== '' && !in_array($timeline, $ZAMAN, true))    $timeline = '';

if ($ad === '')                       bitir(false, 'Adınızı yazın.', 'name', $donus);
if ($tel === '' && $eposta === '')    bitir(false, 'Size dönebilmemiz için telefon veya e-postadan en az birini yazın.', 'phone', $donus);
if ($eposta !== '' && !filter_var($eposta, FILTER_VALIDATE_EMAIL))
                                      bitir(false, 'E-posta adresi eksik görünüyor — örnek: ad@site.com', 'email', $donus);
if (!$onay)                           bitir(false, 'Devam etmek için aydınlatma metnini onaylamanız gerekiyor.', 'consent', $donus);

/* ---- İNSAN OKUNUR ETİKETLER -------------------------------------------- */

$ETIKET = [
    'projectType' => ['villa' => 'Villa / müstakil bahçe', 'site' => 'Site ortak alanı',
                      'cati'  => 'Çatı / teras bahçesi',   'ticari' => 'Ticari alan',
                      'bakim' => 'Bakım sözleşmesi',        'tasarim' => 'Yalnızca tasarım'],
    'budget'      => ['0-250' => '250 bin TL altı', '250-750' => '250–750 bin TL',
                      '750-1500' => '750 bin – 1,5 milyon TL', '1500+' => '1,5 milyon TL üzeri',
                      'bilmiyorum' => 'Henüz bilmiyorum'],
    'timeline'    => ['hemen' => 'Hemen başlamak istiyorum', '3ay' => '3 ay içinde',
                      'sezon' => 'Önümüzdeki dikim sezonu', 'arastiriyorum' => 'Henüz araştırıyorum'],
];
function etiket(string $grup, string $deger): string {
    global $ETIKET;
    if ($deger === '') return '—';
    return $ETIKET[$grup][$deger] ?? $deger;
}

/* ---- MESAJI KUR -------------------------------------------------------- */

$sayfa = '—';
if (isset($_SERVER['HTTP_REFERER']) && is_string($_SERVER['HTTP_REFERER'])) {
    // preg_replace geçersiz UTF-8'de null döner; "?? ''" olmazsa mb_substr patlar.
    $temiz = preg_replace('/[^\PC\s]/u', '', $_SERVER['HTTP_REFERER']) ?? '';
    $sayfa = $temiz !== '' ? mb_substr($temiz, 0, 200, 'UTF-8') : '—';
}

$satirlar = [
    'Proje tipi     : ' . etiket('projectType', $projectType),
    'Yaklaşık alan  : ' . ($area !== '' ? $area . ' m²' : '—'),
    'İlçe           : ' . ($district !== '' ? $district : '—'),
    'Bütçe aralığı  : ' . etiket('budget', $budget),
    'Zamanlama      : ' . etiket('timeline', $timeline),
    '',
    'Ad soyad       : ' . $ad,
    'Telefon        : ' . ($tel !== '' ? $tel : '—'),
    'E-posta        : ' . ($eposta !== '' ? $eposta : '—'),
    '',
    'Notlar:',
    ($notlar !== '' ? $notlar : '—'),
    '',
    '---',
    'Gönderim: ' . gmdate('Y-m-d H:i') . ' UTC',
    'Sayfa   : ' . $sayfa,
    'KVKK onayı: verildi',
];
$govde = implode("\n", $satirlar);

/* Konuya ad yazmak istiyoruz ama başlığa ham veri koymak enjeksiyon riskidir;
   MIME kodlaması hem Türkçe karakteri hem riski çözer. */
$konu = mb_encode_mimeheader($KONU_ONEKI . ' — ' . $ad, 'UTF-8', 'B', "\r\n");

$basliklar = [
    'From: Güven Peyzaj Sitesi <' . $GONDEREN . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'MIME-Version: 1.0',
    'X-Mailer: guvenpeyzaj-site',
];
// Yanıtla tuşu doğrudan talebi gönderene gitsin.
if ($eposta !== '') $basliklar[] = 'Reply-To: ' . $eposta;

/* ---- GÖNDER ------------------------------------------------------------ */

// Hız sınırı işareti BURADA atılır: doğrulama geçti, gönderim başlıyor.
if ($kilit !== '') @touch($kilit);

$gitti = @mail($ALICI, $konu, $govde, implode("\r\n", $basliklar));

/* Kayıt dosyası YALNIZCA mail gidemediyse yazılır. İçinde ad, telefon,
   e-posta ve serbest not düz metin durur; paylaşımlı hostingde 0644 izinle
   bırakılırsa komşu hesaplar okuyabiliyor. Yazdıktan sonra 0600'e çekip
   2 MB'ı aşınca .1 olarak döndürüyoruz ki dosya sonsuza kadar şişmesin. */
$kayit_ok = false;
if (!$gitti) {
    if (is_file($KAYIT) && (int) @filesize($KAYIT) > $KAYIT_TAVAN) {
        @rename($KAYIT, $KAYIT . '.1');
        @chmod($KAYIT . '.1', 0600);
    }
    if (!is_file($KAYIT)) { @touch($KAYIT); @chmod($KAYIT, 0600); }
    $kayit_ok = (bool) @file_put_contents(
        $KAYIT,
        '=== ' . gmdate('c') . ' === mail=HATA' . "\n" . $govde . "\n\n",
        FILE_APPEND | LOCK_EX
    );
    if ($kayit_ok) @chmod($KAYIT, 0600);
}

if ($gitti || $kayit_ok) {
    bitir(true, 'Talebiniz alındı. İki iş günü içinde dönüyoruz.', '', $donus);
}

bitir(false, 'Şu anda gönderemedik. Lütfen telefonla arayın ya da birazdan tekrar deneyin.', 'sunucu', $donus);
