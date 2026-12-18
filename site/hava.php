<?php
/* =========================================================================
   hava.php — ana sayfanın tema anahtarı için hava durumu ara katmanı
   -------------------------------------------------------------------------
   NEDEN SUNUCUDA?
   1) API anahtarı sayfa kodunda görünmesin. Tarayıcıya giden HTML'de anahtar
      olursa herkes kopyalar ve kotanız başkası adına tükenir.
   2) Ziyaretçinin IP adresi üçüncü bir servise gitmesin. Yazı tiplerini de
      aynı gerekçeyle kendi sunucumuzdan veriyoruz (bkz. assets/fonts.css).
   3) Önbellek. Günde binlerce ziyaretçi için tek tek istek atmanın anlamı yok;
      hava 30 dakikada bir değişir.

   YANIT BİÇİMİ (her zaman JSON, her zaman HTTP 200):
     {"ok":true,"gun":true,"kod":"acik","sicaklik":17,"kaynak":"open-meteo","yas":120}
     {"ok":false}                                  <- servis çökerse
   Sayfa ok:false gelse de bozulmaz: gün/gece bilgisini tarayıcı saatinden
   hesaplar, hava katmanını hiç açmaz.

   KURULUM
   - Varsayılan sağlayıcı Open-Meteo'dur ve ANAHTAR İSTEMEZ; dosyayı olduğu
     gibi yükleyince çalışır.
   - OpenWeatherMap kullanmak isterseniz $SAGLAYICI değerini "owm" yapın ve
     anahtarı ÖNCE ortam değişkeniyle verin:  GP_OWM_ANAHTAR=...
     (cPanel > "Environment Variables" ya da .htaccess'te SetEnv).
     Ortam değişkeni yoksa aşağıdaki $OWM_ANAHTAR_DOSYA satırına düşer.
     UYARI: Netlify / Vercel / Cloudflare Pages gibi statik barındırıcılarda
     .php YORUMLANMAZ; dosya kaynak kod olarak indirilir. Anahtarı dosyaya
     yazdıysanız herkese açık olur. Bu dosya PHP çalıştıran bir hosting ister.
   - Yazma izni: önbellek dosyası önce sistemin geçici klasörüne, olmazsa bu
     dosyanın yanına yazılır. Ayrı bir ayar gerekmez.
   ========================================================================= */

/* Hata metni yanıtın önüne düşerse JSON bozulur. Ekrana basma, günlüğe yaz. */
ini_set('display_errors', '0');
ini_set('log_errors', '1');

/* ---- AYARLAR ---------------------------------------------------------- */

// Antakya merkez. Kendi koordinatınızı yazmak isterseniz burası.
const ENLEM  = 36.2023;
const BOYLAM = 36.1613;

// "open-meteo" (anahtarsız, varsayılan) veya "owm" (OpenWeatherMap)
$SAGLAYICI = 'open-meteo';

// Anahtar ÖNCE ortamdan okunur; yanlış hostta dosya indirilse bile sızmaz.
$OWM_ANAHTAR_DOSYA = '';      // örn: 'a1b2c3d4e5f6...'  (son çare)
$cevre_anahtar     = getenv('GP_OWM_ANAHTAR');
$OWM_ANAHTAR       = (is_string($cevre_anahtar) && $cevre_anahtar !== '')
                   ? trim($cevre_anahtar)
                   : $OWM_ANAHTAR_DOSYA;

// Önbellek/geçici dosya adları bu tuzdan türer — rastgele bir dizeyle değiştirin.
$TUZ = 'guven-peyzaj-ol2h-degistirin';

const ONBELLEK_SN  = 1800;    // 30 dakika
const ZAMAN_ASIMI  = 4;       // saniye; servis yavaşsa sayfayı bekletmeyelim
const BAYAT_SN     = 21600;   // 6 saat: servis çökse de elimizdeki son veriyi kullan
const EN_FAZLA_BAYT = 65536;  // servis yanıtı için tavan; normalde ~500 bayt

// Sayfanın tanıdığı beş kelime. Dışarıdan gelen hiçbir şey bu listeyi aşamaz.
const KODLAR = ['acik', 'bulutlu', 'yagmur', 'kar', 'sis'];

/* ---- ÇIKTI BAŞLIKLARI ------------------------------------------------- */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=600');   // tarayıcı da 10 dk tutsun
header('X-Content-Type-Options: nosniff');

/* ---- YARDIMCILAR ------------------------------------------------------ */

function onbellek_yolu(string $tuz): string {
    // Siteye özgü ek: paylaşımlı /tmp'de dosya adı tahmin edilip
    // üzerine yazılamasın (zehirlenmiş önbellek).
    $ad = 'guven-hava-' . substr(hash_hmac('sha256', 'hava-onbellek', $tuz), 0, 16) . '.json';
    $tmp = sys_get_temp_dir();
    if (is_string($tmp) && $tmp !== '' && is_dir($tmp) && is_writable($tmp)) {
        return rtrim($tmp, '/\\') . DIRECTORY_SEPARATOR . $ad;
    }
    return __DIR__ . DIRECTORY_SEPARATOR . '.' . $ad;
}

/* Hem servisten hem önbellekten geleni AYNI süzgeçten geçirir: yanıtta
   yalnızca ok/gun/kod/sicaklik (+kaynak/yas) bulunur. Önbellek bozulmuş,
   zehirlenmiş ya da skaler olsa bile buradan geçemez. */
function duzen($v, int $yas = 0, bool $bayat = false): ?array {
    if (!is_array($v)) return null;

    $kod = (isset($v['kod']) && is_string($v['kod']) && in_array($v['kod'], KODLAR, true))
         ? $v['kod'] : 'acik';

    $sicaklik = null;
    if (isset($v['sicaklik']) && is_numeric($v['sicaklik'])) {
        $s = (int) round((float) $v['sicaklik']);
        if ($s >= -90 && $s <= 60) $sicaklik = $s;      // dünyadaki olası aralık
    }

    $gun = true;
    if (array_key_exists('gun', $v)) {
        $b = filter_var($v['gun'], FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
        $gun = ($b === null) ? true : $b;
    }

    $kaynak = (isset($v['kaynak']) && is_string($v['kaynak'])
               && in_array($v['kaynak'], ['owm', 'open-meteo'], true))
            ? $v['kaynak'] : 'onbellek';

    $c = ['ok' => true, 'gun' => $gun, 'kod' => $kod, 'sicaklik' => $sicaklik,
          'kaynak' => $kaynak, 'yas' => max(0, $yas)];
    if ($bayat) $c['bayat'] = true;
    return $c;
}

function bitir(array $veri): void {
    echo json_encode($veri, JSON_UNESCAPED_UNICODE);
    exit;
}

/* Open-Meteo WMO kodunu sayfanın anladığı beş gruba indirger.
   Sayfa yalnızca bu beş kelimeyi tanır: acik, bulutlu, yagmur, kar, sis */
function wmo_grup(int $k): string {
    if ($k === 0 || $k === 1)                  return 'acik';
    if ($k === 2 || $k === 3)                  return 'bulutlu';
    if ($k === 45 || $k === 48)                return 'sis';
    if ($k >= 51 && $k <= 67)                  return 'yagmur';
    if ($k >= 71 && $k <= 77)                  return 'kar';
    if ($k >= 80 && $k <= 82)                  return 'yagmur';
    if ($k === 85 || $k === 86)                return 'kar';
    if ($k >= 95)                              return 'yagmur';   // fırtına da yağmur katmanı
    return 'acik';
}

/* OpenWeatherMap id'lerini aynı beş gruba indirger. */
function owm_grup(int $id): string {
    if ($id >= 200 && $id < 600) return 'yagmur';
    if ($id >= 600 && $id < 700) return 'kar';
    if ($id >= 700 && $id < 800) return 'sis';
    if ($id === 800)             return 'acik';
    if ($id > 800)               return 'bulutlu';
    return 'acik';
}

/* Yanıt gövdesine TAVAN koyar. Tavansız hâlde büyük (ya da sonsuz) bir yanıt
   bellek limitini tüketip 500 üretiyordu — üstelik HTTP kodu kontrol
   edilmeden ÖNCE, yani 500 dönen bir servis bile siteyi düşürebiliyordu. */
function getir(string $url, int $en_fazla = EN_FAZLA_BAYT): ?string {
    if (function_exists('curl_init')) {
        $ch     = curl_init($url);
        $govde  = '';
        $tasti  = false;
        curl_setopt_array($ch, [
            CURLOPT_TIMEOUT        => ZAMAN_ASIMI,
            CURLOPT_CONNECTTIMEOUT => ZAMAN_ASIMI,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_USERAGENT      => 'guvenpeyzaj-site/1.0',
            // Content-Length biliniyorsa aktarımı hiç başlatma:
            CURLOPT_MAXFILESIZE    => $en_fazla,
            // Bilinmiyorsa (chunked) parça parça say, aşınca aktarımı kes:
            CURLOPT_WRITEFUNCTION  => function ($ch, $parca) use (&$govde, &$tasti, $en_fazla) {
                $govde .= $parca;
                if (strlen($govde) > $en_fazla) { $tasti = true; $govde = ''; return 0; }
                return strlen($parca);
            },
        ]);
        curl_exec($ch);
        $kod = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        curl_close($ch);
        if ($tasti || $kod !== 200 || $govde === '' || strlen($govde) > $en_fazla) return null;
        return $govde;
    }
    // curl yoksa allow_url_fopen'a düş — burada da uzunluk sınırıyla oku.
    $ctx = stream_context_create(['http' => [
        'timeout' => ZAMAN_ASIMI,
        'header'  => "User-Agent: guvenpeyzaj-site/1.0\r\n",
    ]]);
    $govde = @file_get_contents($url, false, $ctx, 0, $en_fazla + 1);
    if (!is_string($govde) || $govde === '' || strlen($govde) > $en_fazla) return null;
    return $govde;
}

/* ---- ÖNBELLEK OKU ------------------------------------------------------ */

$yol  = onbellek_yolu($TUZ);
$eski = null;
if (is_readable($yol)) {
    $ham = @file_get_contents($yol, false, null, 0, EN_FAZLA_BAYT);
    $coz = (is_string($ham) && $ham !== '') ? json_decode($ham, true) : null;
    // 'veri' skaler gelirse eski kod ÖLÜMCÜL hata verip dosya yolunu sızdırıyordu.
    if (is_array($coz) && isset($coz['t']) && is_numeric($coz['t']) && isset($coz['veri'])) {
        $yas   = time() - (int) $coz['t'];
        $temiz = duzen($coz['veri'], $yas);
        if ($temiz !== null && $yas >= 0) {
            if ($yas < ONBELLEK_SN) bitir($temiz);        // taze: servise hiç gitme
            if ($yas < BAYAT_SN)    $eski = $temiz;       // bayat ama acil durum yedeği
        }
    }
}

/* ---- SERVİSE GİT ------------------------------------------------------- */

$veri = null;

if ($SAGLAYICI === 'owm' && $OWM_ANAHTAR !== '') {
    $url = 'https://api.openweathermap.org/data/2.5/weather'
         . '?lat=' . ENLEM . '&lon=' . BOYLAM
         . '&units=metric&lang=tr&appid=' . urlencode($OWM_ANAHTAR);
    $ham = getir($url);
    $j   = $ham ? json_decode($ham, true) : null;
    if (is_array($j) && isset($j['weather'][0]['id'], $j['main']['temp'])) {
        $simdi  = time();
        $dogus  = isset($j['sys']['sunrise']) ? (int) $j['sys']['sunrise'] : null;
        $batis  = isset($j['sys']['sunset'])  ? (int) $j['sys']['sunset']  : null;
        $veri = duzen([
            'gun'      => ($dogus && $batis) ? ($simdi >= $dogus && $simdi < $batis) : true,
            'kod'      => owm_grup((int) $j['weather'][0]['id']),
            'sicaklik' => $j['main']['temp'],
            'kaynak'   => 'owm',
        ]);
    }
}

if ($veri === null) {
    // Open-Meteo: anahtar istemez, ticari olmayan kullanımda ücretsizdir.
    $url = 'https://api.open-meteo.com/v1/forecast'
         . '?latitude='  . ENLEM
         . '&longitude=' . BOYLAM
         . '&current=temperature_2m,is_day,weather_code'
         . '&timezone=Europe%2FIstanbul';
    $ham = getir($url);
    $j   = $ham ? json_decode($ham, true) : null;
    if (is_array($j) && isset($j['current']['weather_code']) && is_numeric($j['current']['weather_code'])) {
        $c = $j['current'];
        $veri = duzen([
            'gun'      => isset($c['is_day']) ? ((int) $c['is_day'] === 1) : true,
            'kod'      => wmo_grup((int) $c['weather_code']),
            'sicaklik' => $c['temperature_2m'] ?? null,
            'kaynak'   => 'open-meteo',
        ]);
    }
}

/* ---- YAZ VE BİTİR ------------------------------------------------------ */

if ($veri !== null) {
    // Atomik yazım: yarım dosya okunmasın diye önce geçiciye, sonra rename.
    $gecici = $yol . '.' . getmypid() . '.tmp';
    if (@file_put_contents($gecici, json_encode(['t' => time(), 'veri' => $veri])) !== false) {
        @chmod($gecici, 0600);
        if (!@rename($gecici, $yol)) @unlink($gecici);
        else @chmod($yol, 0600);
    } else {
        @unlink($gecici);
    }
    bitir($veri);
}

/* Servis çalışmadı. Bayat veri varsa onu ver, yoksa sayfanın kendi
   varsayılanına dönmesi için ok:false. Sayfa her iki durumda da açılır. */
if ($eski !== null) {
    $eski['bayat'] = true;
    bitir($eski);
}
bitir(['ok' => false]);
