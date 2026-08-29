import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   GardenScene — markanın çizilmiş görsel sistemi

   Fotoğraf yokken ekranı boş bırakmak yerine, marka paletinde kurgulanmış
   peyzaj sahneleri çizer.

   İki tasarım kuralı, kart boyutunda okunabilirliği belirler:

   1. AZ AMA GÜÇLÜ FORM. Bu sahneler çoğunlukla ~400 piksel genişliğindeki
      kartlarda görünür; ince detay o ölçekte kaybolur ve görüntü lekeye
      döner. Bu yüzden her sahne birkaç büyük siluet üzerine kurulur.

   2. HER VARYANTA AYRI GÜNÜN SAATİ. Hepsi aynı koyulukta olursa ızgarada
      yan yana dizildiklerinde ayırt edilemezler. Terasta altın saat,
      çatıda mavi saat, koruda sabah pusu, avluda gölge — böylece her kart
      kendi değer aralığına ve renk sıcaklığına sahip olur.
   ------------------------------------------------------------------ */

export type SceneVariant =
  | "hero"
  | "terrace"
  | "rooftop"
  | "pool"
  | "grove"
  | "courtyard"
  | "material"
  | "evening"
  | "studio";

/* ----------------------- ortak çizim parçaları ----------------------- */

function Cypress({ x, y, h, w, fill, opacity = 1 }: {
  x: number; y: number; h: number; w: number; fill: string; opacity?: number;
}) {
  return (
    <path
      d={`M${x} ${y}
          C ${x - w / 2} ${y - h * 0.3}, ${x - w / 2} ${y - h * 0.74}, ${x} ${y - h}
          C ${x + w / 2} ${y - h * 0.74}, ${x + w / 2} ${y - h * 0.3}, ${x} ${y} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

function Canopy({ x, y, r, fill, opacity = 1, trunk, trunkW = 0.07 }: {
  x: number; y: number; r: number; fill: string; opacity?: number; trunk?: string; trunkW?: number;
}) {
  return (
    <g opacity={opacity}>
      {trunk ? (
        <rect x={x - r * trunkW} y={y - r * 1.1} width={r * trunkW * 2} height={r * 1.1} fill={trunk} />
      ) : null}
      <ellipse cx={x} cy={y - r * 1.5} rx={r} ry={r * 0.82} fill={fill} />
      <ellipse cx={x - r * 0.45} cy={y - r * 1.22} rx={r * 0.55} ry={r * 0.44} fill={fill} />
      <ellipse cx={x + r * 0.48} cy={y - r * 1.26} rx={r * 0.5} ry={r * 0.4} fill={fill} />
    </g>
  );
}

function GrassTuft({ x, y, h, stroke, opacity = 0.6, width = 2 }: {
  x: number; y: number; h: number; stroke: string; opacity?: number; width?: number;
}) {
  return (
    <g opacity={opacity} stroke={stroke} strokeWidth={width} strokeLinecap="round" fill="none">
      {[-0.55, -0.28, 0, 0.3, 0.56].map((lean, i) => (
        <path key={i} d={`M${x} ${y} Q ${x + lean * h * 0.4} ${y - h * 0.62} ${x + lean * h} ${y - h}`} />
      ))}
    </g>
  );
}

/** Kuru örgü taş duvar — büyük, okunur bloklar hâlinde. */
function StoneWall({ x, y, w, h, base, light, dark }: {
  x: number; y: number; w: number; h: number; base: string; light: string; dark: string;
}) {
  const rows = 3;
  const rowH = h / rows;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={base} />
      <rect x={x} y={y} width={w} height={rowH * 0.22} fill={light} opacity="0.55" />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: Math.ceil(w / 118) }).map((_, c) => (
          <rect
            key={`${r}-${c}`}
            x={x + c * 118 + (r % 2 ? 58 : 0)}
            y={y + r * rowH}
            width={112}
            height={rowH - 5}
            fill={c % 3 === r % 3 ? light : base}
            opacity={c % 3 === r % 3 ? 0.22 : 0}
          />
        )),
      )}
      {Array.from({ length: rows + 1 }).map((_, r) => (
        <rect key={r} x={x} y={y + r * rowH - 2} width={w} height={4} fill={dark} opacity="0.5" />
      ))}
    </g>
  );
}

/* ------------------------------ ana bileşen ------------------------------ */

export function GardenScene({
  variant = "hero",
  className,
  uid,
  dim = "soft",
}: {
  variant?: SceneVariant;
  className?: string;
  /** Aynı sayfada aynı varyant iki kez kullanılırsa gradyan kimliklerini ayırır. */
  uid?: string;
  /** Üstüne ayrıca perde uygulanan yerlerde "none" kullanılır —
   *  iki karartma üst üste binince sahne siyaha boğulur. */
  dim?: "none" | "soft" | "strong";
}) {
  const id = uid ?? variant;
  const g = (name: string) => `gs-${id}-${name}`;
  const props = { g, dim };

  return (
    <svg
      aria-hidden="true"
      className={cn("h-full w-full", className)}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={g("sun")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4D6" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#E9C489" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#C9A470" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={g("vignette")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B120D" stopOpacity="0" />
          <stop offset="70%" stopColor="#0B120D" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0B120D" stopOpacity="0.5" />
        </linearGradient>

        <filter id={g("grain")} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="11" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      {variant === "hero" ? <HeroScene {...props} /> : null}
      {variant === "terrace" ? <TerraceScene {...props} /> : null}
      {variant === "rooftop" ? <RooftopScene {...props} /> : null}
      {variant === "pool" ? <PoolScene {...props} /> : null}
      {variant === "grove" ? <GroveScene {...props} /> : null}
      {variant === "courtyard" ? <CourtyardScene {...props} /> : null}
      {variant === "material" ? <MaterialScene {...props} /> : null}
      {variant === "evening" ? <EveningScene {...props} /> : null}
      {variant === "studio" ? <StudioScene {...props} /> : null}

      <rect
        width="1600"
        height="900"
        filter={`url(#${g("grain")})`}
        opacity="0.05"
        style={{ mixBlendMode: "overlay" }}
      />
    </svg>
  );
}

type G = (name: string) => string;
type Dim = "none" | "soft" | "strong";
type SceneProps = { g: G; dim: Dim };

function Vignette({ g, dim }: SceneProps) {
  if (dim === "none") return null;
  return (
    <rect
      width="1600"
      height="900"
      fill={`url(#${g("vignette")})`}
      opacity={dim === "strong" ? 1 : 0.6}
    />
  );
}

/* ------------------------------- HERO -------------------------------
   Altın saat. Ufuk %43'te; üstte sakin gökyüzü (başlık burada durur),
   altta katman katman derinleşen bahçe. İlgi sağda toplanır, sol taraf
   metnin okunabilmesi için sade bırakılır.                            */
function HeroScene({ g, dim }: SceneProps) {
  const H = 384;
  return (
    <g>
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2C21" />
          <stop offset="38%" stopColor="#33452F" />
          <stop offset="72%" stopColor="#6F7647" />
          <stop offset="92%" stopColor="#C7A874" />
          <stop offset="100%" stopColor="#E4C88E" />
        </linearGradient>
      </defs>

      <rect width="1600" height={H + 10} fill={`url(#${g("sky")})`} />

      <circle cx="1150" cy={H - 30} r="300" fill={`url(#${g("sun")})`} />
      <circle cx="1150" cy={H - 30} r="44" fill="#FFF6DC" opacity="0.95" />

      <ellipse cx="950" cy={H - 6} rx="1150" ry="30" fill="#EBD1A4" opacity="0.22" />

      {/* Uzak tepe — açık, puslu */}
      <path
        d={`M0 ${H - 12} C 260 ${H - 44}, 470 ${H - 2}, 700 ${H - 22}
            S 1120 ${H - 54}, 1360 ${H - 26} S 1540 ${H - 10}, 1600 ${H - 18}
            L1600 900 L0 900 Z`}
        fill="#8A9068" opacity="0.55"
      />
      {/* Orta tepe */}
      <path
        d={`M0 ${H + 34} C 300 ${H + 8}, 500 ${H + 48}, 760 ${H + 26}
            S 1180 ${H - 4}, 1420 ${H + 22} L1600 ${H + 30} L1600 900 L0 900 Z`}
        fill="#4F6142"
      />

      {/* Servi sırası — sağda yoğun, ufku kırar */}
      {[[1236, H + 60, 176, 32], [1300, H + 66, 138, 26], [1360, H + 58, 196, 35],
        [1424, H + 68, 148, 28], [1488, H + 62, 168, 30], [1548, H + 70, 122, 24],
        [110, H + 66, 130, 25]].map(([x, y, h, w], i) => (
        <Cypress key={i} x={x} y={y} h={h} w={w} fill="#1E2B22" />
      ))}

      <Canopy x={880} y={H + 86} r={54} fill="#26362A" trunk="#1A241C" />
      <Canopy x={1000} y={H + 92} r={36} fill="#2E402F" trunk="#1A241C" />
      <Canopy x={300} y={H + 88} r={44} fill="#233223" opacity={0.9} trunk="#1A241C" />

      {/* Üst teras duvarı */}
      <StoneWall x={0} y={H + 96} w={1600} h={56} base="#6A6A4F" light="#9A9772" dark="#2A2E22" />
      <rect x="0" y={H + 152} width="1600" height="52" fill="#3C4E33" />

      {/* Çim terası */}
      <rect x="0" y={H + 204} width="1600" height="66" fill="#465A38" />
      <StoneWall x={0} y={H + 262} w={1600} h={44} base="#5F6047" light="#8E8B6A" dark="#262A1F" />

      {/* Ayna havuz — açık su, sahnenin en parlak yüzeyi */}
      <rect x="470" y={H + 318} width="960" height="96" rx="6" fill="#5B7268" />
      <rect x="470" y={H + 318} width="960" height="96" rx="6" fill="#0F1A14" opacity="0.35" />
      <rect x="470" y={H + 318} width="960" height="4" fill="#C6D2BC" opacity="0.45" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={520 + i * 60} y={H + 344 + i * 22} width={860 - i * 170}
              height="4" fill="#F0DFB8" opacity={0.32 - i * 0.09} />
      ))}
      {[1236, 1300, 1360].map((x) => (
        <rect key={x} x={x - 13} y={H + 318} width="26" height="70" fill="#14201A" opacity="0.35" />
      ))}

      {/* Ön plan bitki kütlesi */}
      <path
        d={`M0 ${H + 430} C 220 ${H + 402}, 380 ${H + 452}, 580 ${H + 434}
            S 900 ${H + 408}, 1140 ${H + 432} S 1420 ${H + 452}, 1600 ${H + 418}
            L1600 900 L0 900 Z`}
        fill="#16211A"
      />
      {[80, 240, 400, 540, 1080, 1250, 1400, 1540].map((x, i) => (
        <GrassTuft key={x} x={x} y={H + 444 + (i % 3) * 8} h={66 + (i % 4) * 16}
                   stroke="#93A181" opacity={0.55} />
      ))}

      <Vignette g={g} dim={dim} />
    </g>
  );
}

/* ----------------------------- TERASLAR -----------------------------
   Altın saat, sıcak — ızgaradaki en sıcak kart.

   Teras kenarları bilerek eğimlidir. Yatay bantlar bir bahçeyi değil,
   çizgili bir yüzey anlatır; hafif diyagonal ise araziyi ve kot farkını
   okutur. Ortadaki taş merdiven kademeleri birbirine bağlayarak
   kompozisyona derinlik verir.                                        */
function TerraceScene({ g, dim }: SceneProps) {
  /** Bir teras kademesi: eğimli taş duvar yüzü + üstündeki düz alan. */
  const Band = ({ yL, yR, wall, deck, face, faceTop, faceDark, top }: {
    yL: number; yR: number; wall: number; deck: number;
    face: string; faceTop: string; faceDark: string; top: string;
  }) => (
    <g>
      {/* Duvar yüzü */}
      <path d={`M0 ${yL} L1600 ${yR} L1600 ${yR + wall} L0 ${yL + wall} Z`} fill={face} />
      <path d={`M0 ${yL} L1600 ${yR} L1600 ${yR + 12} L0 ${yL + 12} Z`} fill={faceTop} opacity="0.55" />
      {/* Taş derzleri */}
      {Array.from({ length: 13 }).map((_, i) => {
        const t = i / 12;
        const x = t * 1600;
        const y = yL + (yR - yL) * t;
        return <rect key={i} x={x} y={y + 10} width="4" height={wall - 12} fill={faceDark} opacity="0.4" />;
      })}
      <path d={`M0 ${yL + wall} L1600 ${yR + wall} L1600 ${yR + wall + 5} L0 ${yL + wall + 5} Z`} fill={faceDark} opacity="0.5" />
      {/* Düz alan */}
      <path d={`M0 ${yL + wall} L1600 ${yR + wall} L1600 ${yR + wall + deck} L0 ${yL + wall + deck} Z`} fill={top} />
    </g>
  );

  return (
    <g>
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#586A50" />
          <stop offset="42%" stopColor="#95996A" />
          <stop offset="76%" stopColor="#D8BC88" />
          <stop offset="100%" stopColor="#F2DEB0" />
        </linearGradient>
      </defs>

      <rect width="1600" height="300" fill={`url(#${g("sky")})`} />
      <circle cx="1180" cy="250" r="270" fill={`url(#${g("sun")})`} />
      <circle cx="1180" cy="250" r="52" fill="#FFF6DC" opacity="0.92" />

      {/* Uzak tepe */}
      <path d="M0 268 C 280 232, 520 282, 820 254 S 1320 214, 1600 250 L1600 330 L0 330 Z"
            fill="#7B8560" opacity="0.7" />

      {/* Üç kademe — sağa doğru yükselen eğim */}
      <Band yL={296} yR={252} wall={74} deck={78}
            face="#8E8767" faceTop="#BCB28C" faceDark="#3C3729" top="#5E6C44" />
      <Band yL={448} yR={404} wall={82} deck={96}
            face="#847D5F" faceTop="#AFA47F" faceDark="#332F23" top="#4E5C3A" />
      <Band yL={626} yR={582} wall={90} deck={190}
            face="#736C52" faceTop="#9E9576" faceDark="#2A2720" top="#3E4E2F" />

      {/* Taş merdiven — kademeleri bağlayan aks */}
      <g>
        {[[300, 148], [452, 156], [630, 164]].map(([y, w], i) => (
          <g key={i}>
            {[0, 1, 2, 3].map((k) => (
              <g key={k}>
                <rect x={960 - w / 2 - k * 5} y={y + 74 + k * 20} width={w + k * 10} height="14" fill="#C9C0A0" />
                <rect x={960 - w / 2 - k * 5} y={y + 88 + k * 20} width={w + k * 10} height="7" fill="#6E6852" />
              </g>
            ))}
          </g>
        ))}
      </g>

      {/* Zeytinler — gümüş taçlar, kademelere oturur */}
      <Canopy x={330} y={444} r={82} fill="#9AA88A" trunk="#514534" trunkW={0.11} />
      <Canopy x={1250} y={400} r={64} fill="#8E9C7E" trunk="#514534" trunkW={0.11} />
      <Canopy x={620} y={622} r={92} fill="#849373" trunk="#4A4030" trunkW={0.1} />
      <Canopy x={1400} y={578} r={70} fill="#93A183" trunk="#4A4030" trunkW={0.1} />
      <Canopy x={200} y={806} r={76} fill="#78876A" trunk="#42392B" trunkW={0.1} />

      {/* Lavanta bantları ve süs otları */}
      {[[120, 470], [430, 462], [1330, 420], [520, 646], [1180, 604], [760, 830], [1420, 820]].map(
        ([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={70} ry={20} fill="#7C7A9E" opacity="0.42" />
        ),
      )}
      {[80, 250, 560, 1120, 1500].map((x, i) => (
        <GrassTuft key={x} x={x} y={i % 2 ? 660 : 838} h={62 + (i % 3) * 16} stroke="#B0B892" opacity={0.7} />
      ))}

      <Vignette g={g} dim={dim} />
    </g>
  );
}

/* ------------------------------- ÇATI -------------------------------
   Mavi saat. Izgaradaki en soğuk kart. Sıcak pencere ışıkları soğuk
   gökyüzüne karşı güçlü kontrast kurar.                               */
function RooftopScene({ g, dim }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16233A" />
          <stop offset="52%" stopColor="#2E445C" />
          <stop offset="84%" stopColor="#6E6E6B" />
          <stop offset="100%" stopColor="#B4915E" />
        </linearGradient>
      </defs>

      <rect width="1600" height="560" fill={`url(#${g("sky")})`} />

      {/* Şehir silueti — sıcak pencereler */}
      {[[0, 300, 130, 260], [140, 240, 104, 320], [258, 340, 150, 220],
        [420, 270, 118, 290], [552, 360, 130, 200], [1000, 320, 116, 240],
        [1130, 250, 140, 310], [1284, 340, 122, 220], [1420, 286, 180, 274],
      ].map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill="#111C28" />
          {Array.from({ length: 8 }).map((_, k) => (
            <rect key={k} x={x + 16 + (k % 3) * 34} y={y + 24 + Math.floor(k / 3) * 46}
                  width="18" height="24" fill="#F2C980"
                  opacity={(i + k) % 4 === 0 ? 0.85 : (i + k) % 3 === 0 ? 0.4 : 0.14} />
          ))}
        </g>
      ))}

      {/* Parapet */}
      <rect x="0" y="556" width="1600" height="26" fill="#2A3630" />
      <rect x="0" y="556" width="1600" height="5" fill="#8C9478" opacity="0.6" />

      {/* Isıl işlem görmüş ahşap deck — sıcak, açık */}
      <rect x="0" y="582" width="1600" height="318" fill="#7A5C3C" />
      {Array.from({ length: 11 }).map((_, i) => (
        <rect key={i} x="0" y={594 + i * 29} width="1600" height="4" fill="#4E3A24" opacity="0.6" />
      ))}
      <rect x="0" y="582" width="1600" height="8" fill="#C29A64" opacity="0.4" />

      {/* Saksılar ve süs otları — büyük, okunur kütleler */}
      {[[140, 200, 130], [430, 150, 100], [1050, 176, 116], [1330, 220, 140]].map(
        ([x, w, h], i) => (
          <g key={i}>
            <rect x={x} y={582 - h} width={w} height={h} fill="#20302A" />
            <rect x={x} y={582 - h} width={w} height="8" fill="#8C9478" opacity="0.5" />
            <GrassTuft x={x + w * 0.5} y={582 - h + 8} h={122 + (i % 3) * 26} stroke="#B9C2A0" opacity={0.8} width={2.6} />
            <GrassTuft x={x + w * 0.22} y={582 - h + 8} h={94} stroke="#A2AC8C" opacity={0.7} width={2.4} />
            <GrassTuft x={x + w * 0.78} y={582 - h + 8} h={104} stroke="#A2AC8C" opacity={0.7} width={2.4} />
          </g>
        ),
      )}

      <Canopy x={760} y={582} r={72} fill="#28382E" trunk="#1C2620" />

      {/* Gizli şerit aydınlatma */}
      <rect x="0" y="578" width="1600" height="4" fill="#F2C980" opacity="0.5" />
      <ellipse cx="800" cy="614" rx="760" ry="32" fill="#F2C980" opacity="0.1" />

      <Vignette g={g} dim={dim} />
    </g>
  );
}

/* ------------------------------- HAVUZ ------------------------------
   Akşam. Su, sahnenin en açık yüzeyi olarak kurgulanır; koyu servi
   siluetleri ve sıcak duvar yıkaması ona karşı kontrast oluşturur.    */
function PoolScene({ g, dim }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1F3038" />
          <stop offset="60%" stopColor="#3E4C46" />
          <stop offset="100%" stopColor="#9A7C50" />
        </linearGradient>
        <linearGradient id={g("water")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7E9A90" />
          <stop offset="55%" stopColor="#4A6A62" />
          <stop offset="100%" stopColor="#2C4038" />
        </linearGradient>
      </defs>

      <rect width="1600" height="420" fill={`url(#${g("sky")})`} />

      {/* Sıyırma aydınlatmalı taş duvar */}
      <rect x="0" y="360" width="1600" height="150" fill="#4E4636" />
      {[180, 520, 860, 1200, 1520].map((x) => (
        <ellipse key={x} cx={x} cy={508} rx={150} ry={110} fill="#F0C88A" opacity="0.16" />
      ))}
      <rect x="0" y="360" width="1600" height="6" fill="#9A8A66" opacity="0.5" />

      {/* Koyu servi siluetleri */}
      {[70, 148, 226, 1330, 1408, 1486, 1564].map((x, i) => (
        <Cypress key={x} x={x} y={512} h={260 + (i % 3) * 44} w={44} fill="#16221C" />
      ))}
      <Canopy x={380} y={512} r={58} fill="#1C2A22" trunk="#141C17" />
      <Canopy x={1180} y={512} r={48} fill="#1C2A22" trunk="#141C17" />

      {/* Havuz kenarı */}
      <rect x="0" y="510" width="1600" height="62" fill="#57503C" />
      <rect x="0" y="510" width="1600" height="6" fill="#A2926C" opacity="0.6" />

      {/* Havuz — açık su */}
      <rect x="110" y="572" width="1380" height="240" rx="8" fill={`url(#${g("water")})`} />
      {/* Servi yansımaları */}
      {[70, 148, 226, 1330, 1408, 1486].map((x, i) => (
        <rect key={x} x={x - 20} y={572} width={40} height={110 + (i % 3) * 24} fill="#16221C" opacity="0.38" />
      ))}
      {/* Su altı armatürleri */}
      {[320, 620, 920, 1220].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={616} rx="110" ry="26" fill="#E8F0E0" opacity="0.16" />
          <ellipse cx={x} cy={616} rx="34" ry="9" fill="#FFFFFF" opacity="0.28" />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={160 + i * 70} y={664 + i * 40} width={1280 - i * 200} height="4"
              fill="#DCE8D8" opacity={0.22 - i * 0.06} />
      ))}

      {/* Ön plan taş */}
      <rect x="0" y="812" width="1600" height="88" fill="#3E3A2C" />
      {[60, 300, 1220, 1500].map((x, i) => (
        <GrassTuft key={x} x={x} y={820} h={72 + (i % 2) * 20} stroke="#8C9A7C" opacity={0.55} />
      ))}

      <Vignette g={g} dim={dim} />
    </g>
  );
}

/* --------------------------- SİTE / KORU ----------------------------
   Sabah pusu. Izgaradaki en açık kart. Ağaçlar pus içinde geriye doğru
   açılarak derinlik kurar; taş yol merkeze doğru daralır.             */
function GroveScene({ g, dim }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B9C4A8" />
          <stop offset="55%" stopColor="#D4DAC4" />
          <stop offset="100%" stopColor="#E6E8D8" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${g("sky")})`} />
      <circle cx="800" cy="300" r="320" fill={`url(#${g("sun")})`} opacity="0.7" />

      {/* Uzak ağaç sırası — puslu, açık */}
      {[60, 200, 340, 1260, 1400, 1540].map((x, i) => (
        <Canopy key={`f${x}`} x={x} y={520} r={72 + (i % 3) * 12} fill="#93A487" opacity={0.45} trunk="#7E8C76" />
      ))}
      <rect x="0" y="470" width="1600" height="70" fill="#CBD3BC" opacity="0.55" />

      {/* Orta katman */}
      {[180, 430, 1180, 1430].map((x, i) => (
        <Canopy key={`m${x}`} x={x} y={620} r={92 + (i % 2) * 16} fill="#5E7355" opacity={0.75} trunk="#4A4436" />
      ))}
      <rect x="0" y="580" width="1600" height="60" fill="#D2D8C2" opacity="0.35" />

      {/* Ön katman — koyu, keskin */}
      <Canopy x={330} y={760} r={128} fill="#2C3D2C" trunk="#3A3226" trunkW={0.11} />
      <Canopy x={1290} y={770} r={116} fill="#293A29" trunk="#3A3226" trunkW={0.11} />

      {/* Çim */}
      <path d="M0 690 C 300 672, 620 700, 900 686 S 1360 664, 1600 688 L1600 900 L0 900 Z" fill="#5A6E46" />
      <path d="M0 764 C 340 748, 700 776, 1020 762 S 1400 742, 1600 764 L1600 900 L0 900 Z" fill="#465939" />

      {/* Açık taş yürüyüş yolu — perspektif aksı */}
      <path d="M600 900 L1000 900 L892 688 L724 688 Z" fill="#CFC9B2" />
      <path d="M600 900 L1000 900 L988 872 L612 872 Z" fill="#E2DCC6" opacity="0.6" />
      {[706, 736, 772, 814, 862].map((y, i) => (
        <line key={y} x1={726 + i * 8} y1={y} x2={890 - i * 8} y2={y} stroke="#9A9580" strokeWidth="3" opacity="0.45" />
      ))}

      {/* Ahşap oturma birimleri */}
      {[[210, 800], [1200, 806]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="230" height="18" rx="4" fill="#6B563A" />
          <rect x={x + 22} y={y + 18} width="16" height="46" fill="#54432D" />
          <rect x={x + 194} y={y + 18} width="16" height="46" fill="#54432D" />
        </g>
      ))}

      {[100, 480, 1080, 1500].map((x, i) => (
        <GrassTuft key={x} x={x} y={840 + (i % 2) * 14} h={70} stroke="#6E8054" opacity={0.6} />
      ))}

      <Vignette g={g} dim={dim} />
    </g>
  );
}

/* ------------------------------ İÇ AVLU -----------------------------
   Gölge. Açık kireç sıvalı duvar, koyu akçaağaç ve su öğesine karşı
   güçlü bir değer kontrastı kurar.                                    */
function CourtyardScene({ g, dim }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={g("wall")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C6BCA0" />
          <stop offset="70%" stopColor="#A79C82" />
          <stop offset="100%" stopColor="#7E7660" />
        </linearGradient>
      </defs>

      {/* Kireç sıvalı duvar */}
      <rect width="1600" height="660" fill={`url(#${g("wall")})`} />

      {/* Yapraklardan süzülen benekli ışık */}
      {[[240, 120, 110], [470, 210, 78], [700, 110, 92], [930, 190, 70],
        [1150, 130, 100], [1380, 220, 84], [340, 350, 66], [1020, 380, 74],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#F4E8C8" opacity="0.35" />
      ))}
      {[[150, 260, 60], [620, 330, 52], [1260, 340, 58]].map(([x, y, r], i) => (
        <ellipse key={`s${i}`} cx={x} cy={y} rx={r} ry={r * 0.72} fill="#5E5A48" opacity="0.22" />
      ))}

      {/* Perde akışlı koyu bazalt su öğesi — sahnenin odağı */}
      <rect x="600" y="180" width="400" height="440" fill="#25302A" />
      <rect x="600" y="180" width="400" height="10" fill="#8A9484" opacity="0.6" />
      {[628, 694, 760, 826, 892, 950].map((x) => (
        <rect key={x} x={x} y={192} width="14" height="428" fill="#A8BCA8" opacity="0.24" />
      ))}
      <ellipse cx="800" cy="628" rx="230" ry="26" fill="#B4C6B0" opacity="0.2" />

      {/* Su haznesi */}
      <rect x="530" y="620" width="540" height="60" rx="5" fill="#1E2A24" />
      <rect x="530" y="620" width="540" height="5" fill="#B4C6B0" opacity="0.35" />

      {/* Heykelsi çok gövdeli akçaağaç — koyu siluet */}
      <g>
        <path d="M270 690 L286 470 M270 690 L216 510 M270 690 L330 520"
              stroke="#3A2E24" strokeWidth="14" fill="none" strokeLinecap="round" />
        <Canopy x={280} y={520} r={92} fill="#5C3A34" />
        <Canopy x={200} y={548} r={62} fill="#6B453A" opacity={0.85} />
      </g>
      <g>
        <path d="M1340 690 L1330 540" stroke="#3A2E24" strokeWidth="11" fill="none" strokeLinecap="round" />
        <Canopy x={1332} y={556} r={70} fill="#4E3A32" opacity={0.9} />
      </g>

      {/* Yarma bazalt döşeme */}
      <rect x="0" y="660" width="1600" height="240" fill="#3A423A" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1="0" y1={700 + i * 46} x2="1600" y2={700 + i * 46} stroke="#252C26" strokeWidth="4" opacity="0.7" />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1={110 + i * 230} y1="660" x2={110 + i * 230} y2="900" stroke="#252C26" strokeWidth="4" opacity="0.5" />
      ))}

      {/* Yosun ve eğrelti */}
      <path d="M0 700 C 170 680, 320 716, 450 700 L450 780 L0 780 Z" fill="#3E5638" />
      <path d="M1150 694 C 1300 674, 1450 710, 1600 690 L1600 776 L1150 776 Z" fill="#3E5638" />
      {[80, 260, 1230, 1450].map((x, i) => (
        <GrassTuft key={x} x={x} y={718 + (i % 2) * 10} h={76} stroke="#86A07E" opacity={0.7} />
      ))}

      <Vignette g={g} dim={dim} />
    </g>
  );
}

/* ------------------------------ MALZEME -----------------------------
   Makro detay: yarma andezit taş ile ısıl işlem görmüş çamın birleşimi.

   Önceki sürüm düz bir dokuydu ve büyük gösterimde lekeye dönüşüyordu.
   Bu kurguda malzemeler ayrı ayrı okunur: taş, derzleri belli bloklar
   hâlinde ve üst kenarları ışık alacak biçimde; ahşap, arası görünen
   ayrı tahtalar hâlinde. Aradaki yosun bandı kompozisyonun odağıdır.  */
function MaterialScene({ g, dim }: SceneProps) {
  const rows = [
    { y: 0, h: 118, offset: 0 },
    { y: 118, h: 104, offset: 150 },
    { y: 222, h: 112, offset: 60 },
    { y: 334, h: 96, offset: 210 },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={g("stone")} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#A9A79C" />
          <stop offset="100%" stopColor="#7C7A70" />
        </linearGradient>
        <linearGradient id={g("wood")} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#8A6842" />
          <stop offset="100%" stopColor="#5E4630" />
        </linearGradient>
      </defs>

      {/* --- Yarma andezit: derzleri belli bloklar --- */}
      <rect x="0" y="0" width="1600" height="430" fill={`url(#${g("stone")})`} />
      {rows.map((row, r) =>
        Array.from({ length: 6 }).map((_, c) => {
          const w = 300 + ((r + c) % 3) * 60;
          const x = -row.offset + c * (w + 10);
          const tone = ["#B4B2A6", "#98968C", "#A4A298", "#8C8A80"][(r + c) % 4];
          return (
            <g key={`${r}-${c}`}>
              <rect x={x} y={row.y} width={w} height={row.h - 8} fill={tone} />
              {/* Üst kenar ışığı — ışık sol üstten gelir */}
              <rect x={x} y={row.y} width={w} height="7" fill="#D2D0C4" opacity="0.55" />
              <rect x={x} y={row.y} width="6" height={row.h - 8} fill="#C4C2B6" opacity="0.35" />
              {/* Taşın kendi beneği */}
              {Array.from({ length: 4 }).map((_, k) => (
                <ellipse
                  key={k}
                  cx={x + 50 + ((k * 97) % (w - 90))}
                  cy={row.y + 26 + ((k * 41) % (row.h - 52))}
                  rx={16 + (k % 3) * 9}
                  ry={10 + (k % 2) * 6}
                  fill={k % 2 ? "#6E6C63" : "#C0BEB2"}
                  opacity="0.3"
                />
              ))}
            </g>
          );
        }),
      )}

      {/* --- Derz: yosun bandı ve su damlaları (odak) --- */}
      <rect x="0" y="422" width="1600" height="30" fill="#161D16" />
      <path
        d="M0 428 C 240 418, 430 444, 690 432 S 1150 420, 1600 438 L1600 456 L0 456 Z"
        fill="#4E6A44"
      />
      <path
        d="M0 428 C 240 418, 430 444, 690 432 S 1150 420, 1600 438"
        stroke="#7FA06E" strokeWidth="4" fill="none" opacity="0.6"
      />
      {[190, 455, 745, 1035, 1310, 1520].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={436 + (i % 2) * 7} rx="15" ry="12" fill="#EDF3E6" opacity="0.6" />
          <ellipse cx={x - 4} cy={432 + (i % 2) * 7} rx="5" ry="4" fill="#FFFFFF" opacity="0.75" />
        </g>
      ))}

      {/* --- Isıl işlem görmüş çam: ayrı tahtalar --- */}
      <rect x="0" y="452" width="1600" height="448" fill={`url(#${g("wood")})`} />
      {Array.from({ length: 6 }).map((_, i) => {
        const y = 460 + i * 74;
        const tone = ["#8A6842", "#7A5C3C", "#946F46", "#6E5236"][i % 4];
        return (
          <g key={i}>
            <rect x="0" y={y} width="1600" height="66" fill={tone} />
            {/* Tahta üst kenarı ışık, alt kenarı gölge */}
            <rect x="0" y={y} width="1600" height="3" fill="#C29A64" opacity="0.5" />
            <rect x="0" y={y + 66} width="1600" height="8" fill="#3A2A1B" opacity="0.75" />
            {/* Damar */}
            {Array.from({ length: 5 }).map((_, k) => (
              <path
                key={k}
                d={`M${-60 + k * 340} ${y + 8}
                    C ${60 + k * 340} ${y + 26}, ${20 + k * 340} ${y + 44}, ${140 + k * 340} ${y + 60}`}
                stroke={i % 2 ? "#5E4630" : "#A88054"}
                strokeWidth="4"
                fill="none"
                opacity="0.45"
              />
            ))}
          </g>
        );
      })}
      {/* Budaklar */}
      {[[360, 530], [1010, 682], [1390, 604]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="34" ry="21" fill="#4A3524" opacity="0.75" />
          <ellipse cx={x} cy={y} rx="16" ry="10" fill="#2E2116" opacity="0.85" />
        </g>
      ))}

      {/* Sol üstten gelen yumuşak ışık */}
      <ellipse cx="240" cy="90" rx="720" ry="400" fill="#FFF4D6" opacity="0.16" />
      <Vignette g={g} dim={dim} />
    </g>
  );
}

/* ------------------------------- AKŞAM ------------------------------
   Gece. Sıcak ışık noktaları koyu zemine karşı en güçlü kontrastı
   kurar; masa ve sandalye siluetleri sahneyi okunur kılar.            */
function EveningScene({ g, dim }: SceneProps) {
  return (
    <g>
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#111C26" />
          <stop offset="60%" stopColor="#22323A" />
          <stop offset="100%" stopColor="#5E5744" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill={`url(#${g("sky")})`} />

      {/* Ağaç kubbesi */}
      <path d="M0 250 C 220 130, 460 216, 660 156 S 1060 106, 1280 186 S 1500 156, 1600 224 L1600 0 L0 0 Z"
            fill="#0E1A16" />
      <Canopy x={220} y={470} r={130} fill="#132119" trunk="#0D1512" trunkW={0.09} />
      <Canopy x={1380} y={480} r={118} fill="#132119" trunk="#0D1512" trunkW={0.09} />

      {/* İpe dizili ışıklar */}
      {[0, 1].map((row) => {
        const y0 = 236 + row * 84;
        const sag = 132 - row * 10;
        return (
          <g key={row}>
            <path d={`M110 ${y0} C 480 ${y0 + sag}, 1120 ${y0 + sag}, 1490 ${y0 - 6}`}
                  stroke="#4E4838" strokeWidth="3" fill="none" opacity="0.7" />
            {Array.from({ length: 14 }).map((_, i) => {
              const t = i / 13;
              const x = 110 + t * 1380;
              const y = y0 + Math.sin(t * Math.PI) * sag;
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="34" fill="#F0C77E" opacity="0.14" />
                  <circle cx={x} cy={y} r="8" fill="#FFF1CE" />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Uzun yemek masası */}
      <rect x="300" y="616" width="1000" height="26" rx="5" fill="#7A5C3C" />
      <rect x="300" y="616" width="1000" height="7" rx="3" fill="#C29A64" opacity="0.7" />
      {[360, 660, 960, 1230].map((x) => (
        <rect key={x} x={x} y={642} width="20" height="140" fill="#4E3A24" />
      ))}

      {/* Sandalye siluetleri */}
      {[400, 590, 780, 970, 1160].map((x) => (
        <g key={x} opacity="0.75">
          <rect x={x} y={534} width="12" height="86" fill="#241D16" />
          <rect x={x + 78} y={534} width="12" height="86" fill="#241D16" />
          <rect x={x} y={534} width="90" height="10" fill="#241D16" />
        </g>
      ))}

      {/* Mumlar ve seramik */}
      {[440, 640, 840, 1040, 1200].map((x, i) => (
        <g key={x}>
          <rect x={x} y={584} width="11" height="32" fill="#EFE4CA" />
          <circle cx={x + 5} cy={578} r="22" fill="#F5CE86" opacity="0.22" />
          <circle cx={x + 5} cy={578} r="6" fill="#FFF6DC" />
          {i % 2 === 0 ? <ellipse cx={x + 76} cy={608} rx="34" ry="9" fill="#D6CFB8" opacity="0.7" /> : null}
        </g>
      ))}

      {/* Taş döşeme */}
      <rect x="0" y="782" width="1600" height="118" fill="#3A362C" />
      {[812, 850].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#24211A" strokeWidth="4" opacity="0.6" />
      ))}

      {/* Aydınlatılan bitki yatakları */}
      {[[0, 300], [1300, 300]].map(([x, w], i) => (
        <g key={i}>
          <path d={`M${x} 776 C ${x + w * 0.3} 748, ${x + w * 0.7} 792, ${x + w} 764 L${x + w} 830 L${x} 830 Z`}
                fill="#1B2A1E" />
          <ellipse cx={x + w * 0.5} cy={786} rx={w * 0.4} ry="34" fill="#F0C77E" opacity="0.12" />
          <GrassTuft x={x + w * 0.3} y={782} h={82} stroke="#A9B692" opacity={0.55} />
          <GrassTuft x={x + w * 0.7} y={786} h={68} stroke="#A9B692" opacity={0.5} />
        </g>
      ))}

      <Vignette g={g} dim={dim} />
    </g>
  );
}

/* ------------------------------ STÜDYO ------------------------------
   Açık pafta, koyu ahşap masa. Izgarada açık değerli bir kart olarak
   çalışır ve stüdyonun teknik yönünü anlatır.                         */
function StudioScene({ g, dim }: SceneProps) {
  return (
    <g>
      <rect width="1600" height="900" fill="#5E4830" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x="0" y={40 + i * 92} width="1600" height="6" fill="#42321F" opacity="0.5" />
      ))}
      <ellipse cx="1180" cy="90" rx="760" ry="440" fill="#FFF4D6" opacity="0.16" />

      {/* Açılmış pafta */}
      <g>
        <rect x="150" y="150" width="960" height="700" rx="4" fill="#EDE7D6" />
        <rect x="150" y="150" width="960" height="700" rx="4" fill="#1F2E23" opacity="0.05" />
        <rect x="186" y="186" width="888" height="628" fill="none" stroke="#6B7C63" strokeWidth="3" opacity="0.7" />

        {/* Antet */}
        <rect x="838" y="682" width="236" height="132" fill="none" stroke="#6B7C63" strokeWidth="3" opacity="0.7" />
        {[706, 730, 754, 778].map((y) => (
          <line key={y} x1="856" y1={y} x2="1056" y2={y} stroke="#93A08A" strokeWidth="4" opacity="0.7" />
        ))}

        {/* Plan — bitki taçları ve aks çizgileri */}
        {[[320, 330, 62], [480, 420, 84], [660, 320, 50], [760, 480, 72],
          [400, 590, 58], [580, 570, 44], [300, 700, 50], [700, 690, 62],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#6B7C63" strokeWidth="3" opacity="0.85" />
            <circle cx={cx} cy={cy} r={r * 0.3} fill="#6B7C63" opacity="0.4" />
            <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="#6B7C63" strokeWidth="1.5" opacity="0.5" />
            <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke="#6B7C63" strokeWidth="1.5" opacity="0.5" />
          </g>
        ))}
        <rect x="238" y="278" width="560" height="500" fill="none" stroke="#A98B5C" strokeWidth="4" opacity="0.85" />
        <line x1="238" y1="528" x2="798" y2="528" stroke="#A98B5C" strokeWidth="2.5" opacity="0.55" strokeDasharray="14 10" />
        <line x1="518" y1="278" x2="518" y2="778" stroke="#A98B5C" strokeWidth="2.5" opacity="0.55" strokeDasharray="14 10" />
      </g>

      {/* Ölçek cetveli */}
      <g transform="rotate(-7 1300 300)">
        <rect x="1160" y="268" width="420" height="42" rx="4" fill="#DDD3B8" />
        {Array.from({ length: 21 }).map((_, i) => (
          <line key={i} x1={1178 + i * 20} y1="268" x2={1178 + i * 20} y2={i % 5 === 0 ? 294 : 284}
                stroke="#4A4335" strokeWidth="2.5" />
        ))}
      </g>

      {/* Malzeme numuneleri */}
      <rect x="1180" y="392" width="210" height="150" rx="3" fill="#9A988D" />
      {Array.from({ length: 10 }).map((_, i) => (
        <ellipse key={i} cx={1204 + (i * 53) % 180} cy={416 + (i * 41) % 116} rx="20" ry="13"
                 fill="#7E7C72" opacity="0.55" />
      ))}
      <rect x="1330" y="590" width="220" height="140" rx="3" fill="#7A5C3C" />
      {[610, 634, 658, 682, 706].map((y) => (
        <line key={y} x1="1330" y1={y} x2="1550" y2={y} stroke="#4E3A24" strokeWidth="4" opacity="0.6" />
      ))}

      {/* Saksıda süs otu */}
      <g>
        <path d="M40 880 L84 720 L226 720 L270 880 Z" fill="#6E5238" />
        <rect x="84" y="716" width="142" height="12" fill="#8E6E4A" opacity="0.7" />
        <GrassTuft x={155} y={716} h={230} stroke="#A9B692" opacity={0.9} width={3} />
        <GrassTuft x={112} y={718} h={180} stroke="#93A083" opacity={0.75} width={2.6} />
        <GrassTuft x={200} y={718} h={196} stroke="#93A083" opacity={0.75} width={2.6} />
      </g>

      <Vignette g={g} dim={dim} />
    </g>
  );
}
