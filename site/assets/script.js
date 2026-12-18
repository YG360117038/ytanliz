/* ==================================================================
   Güven Peyzaj — site betiği

   Çerçeve yok, derleme yok. Dört iş yapar:
     1. Kaydırınca başlığı açık zemine geçirir
     2. Mobil menüyü açar/kapatır
     3. Kaydırma ile beliren içeriği görünür yapar
     4. Proje indeksinde imleci takip eden önizlemeyi çalıştırır
     5. İletişim formunun adımlarını ve doğrulamasını yürütür

   Hepsi "olsa iyi olur" katmanıdır: JavaScript çalışmasa da sayfa
   okunur ve gezilebilir kalır.
   ================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Başlık ---------- */
  var header = document.querySelector(".site-header");
  if (header && header.dataset.overlay === "true") {
    var syncHeader = function () {
      header.dataset.solid = window.scrollY > 24 ? "true" : "false";
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /* ---------- 2. Mobil menü ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobil-menu");
  if (toggle && menu) {
    var setMenu = function (open) {
      menu.dataset.open = open ? "true" : "false";
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
      // Menü açıkken başlık her zaman açık zeminde olmalı
      if (header && header.dataset.overlay === "true" && open) header.dataset.solid = "true";
    };
    toggle.addEventListener("click", function () {
      setMenu(menu.dataset.open !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.dataset.open === "true") { setMenu(false); toggle.focus(); }
    });
  }

  /* ---------- 3. Beliren içerik ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.dataset.visible = "true"; });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.dataset.visible = "true";
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 3b. Kaydırmayla olgunlaşan hero ----------
     Sahne bir videodan değil, elle çizilmiş bir SVG'den sürülür: kredi,
     indirme ve kod çözme maliyeti yok, her ekranda net kalıyor.

     Motor üç kurala uyar:
       1. Hedef değer kaydırmada okunur, gösterilen değer ona doğru
          yumuşatılır (lerp); böylece savurmalar yumuşar.
       2. Döngü yakınsayınca durur, boşa kare harcamaz.
       3. DOM'a yalnızca değer gerçekten değiştiğinde yazılır.

     Dar ekranda ve hareket azaltıldığında motor hiç kurulmaz; sahne
     son karesinde, yani olgun bahçede kalır. */
  var hero = document.querySelector(".hero[data-scrub]");
  if (hero) {
    var wide = window.matchMedia("(min-width: 861px)");
    var scene = hero.querySelector(".hero-scene");
    var bands = [].slice.call(hero.querySelectorAll(".hero__band"));
    var track = hero.querySelector(".hero__track");
    var armed = null, frame = null, shown = 0, target = 0;
    // Önbellek öğe başına tutulur: dört durak da "--o" adını kullanıyor,
    // tek bir nesnede anahtar çakışıyor ve ilkinden sonrakiler yazılmıyordu.
    var last = new WeakMap();

    // Katman rampası: [a, b] aralığında 0'dan 1'e, dışında kırpılır
    function ramp(t, a, b) {
      var v = (t - a) / (b - a);
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }
    // Durak: uzun plato, kısa giriş ve çıkış
    function plateau(t, a, b) {
      if (t <= a || t >= b) return 0;
      var p = (t - a) / (b - a), r = 0.16;
      var v = Math.min(p, 1 - p) / r;
      return v > 1 ? 1 : v;
    }
    function put(el, name, value) {
      var v = value.toFixed(3);
      var seen = last.get(el);
      if (!seen) { seen = {}; last.set(el, seen); }
      if (seen[name] === v) return;          // değişmediyse yazma
      seen[name] = v;
      el.style.setProperty(name, v);
    }

    function paint(t) {
      put(scene, "--k1", 1 - ramp(t, 0.02, 0.20));
      put(scene, "--k2", ramp(t, 0.14, 0.46));
      put(scene, "--k3", ramp(t, 0.38, 0.58));
      put(scene, "--k4", ramp(t, 0.48, 0.88));
      put(scene, "--k5", ramp(t, 0.70, 1.00));
      // Aralıklar hafif bindirmeli: aksi hâlde iki durak arasında
      // hiçbir yazının olmadığı bir boşluk kalıyor.
      var RANGE = [[-0.12, 0.26], [0.24, 0.54], [0.50, 0.80], [0.74, 1.12]];
      for (var i = 0; i < bands.length; i++) {
        put(bands[i], "--o", plateau(t, RANGE[i][0], RANGE[i][1]));
      }
    }

    function measure() {
      var r = track.getBoundingClientRect();
      var span = r.height - window.innerHeight;
      target = span <= 0 ? 1 : Math.max(0, Math.min(1, -r.top / span));
    }

    function tick() {
      shown += (target - shown) * 0.16;
      if (Math.abs(target - shown) < 0.0008) shown = target;
      paint(shown);
      frame = shown === target ? null : requestAnimationFrame(tick);
    }

    function wake() {
      measure();
      if (frame === null) frame = requestAnimationFrame(tick);
    }

    function arm() {
      var on = wide.matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (on === armed) return;
      armed = on;
      hero.dataset.scrub = on ? "on" : "off";
      if (on) {
        addEventListener("scroll", wake, { passive: true });
        addEventListener("resize", wake);
        shown = 0; last = new WeakMap();
        wake();
      } else {
        removeEventListener("scroll", wake);
        removeEventListener("resize", wake);
        if (frame !== null) { cancelAnimationFrame(frame); frame = null; }
        // Sahne son karesine döner: olgun bahçe
        last = new WeakMap();
        paint(1);
        bands.forEach(function (b) { b.style.removeProperty("--o"); });
      }
    }

    arm();
    // Ekran döndüğünde ya da hareket tercihi değiştiğinde kapılar canlı kalır
    wide.addEventListener("change", arm);
    window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", arm);
  }

  /* ---------- 4. Proje indeksi önizlemesi ----------
     İmleç konumu her piksel hareketinde değil, kare başına bir kez
     güncellenir; aksi hâlde ana iş parçacığı boğulur. */
  var index = document.querySelector("[data-index]");
  if (index && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
    var preview = index.querySelector(".index__preview");
    var previewImg = preview && preview.querySelector("img");
    var rows = index.querySelectorAll("[data-scene-src]");
    var frame = null;

    rows.forEach(function (row) {
      row.addEventListener("mouseenter", function () {
        if (previewImg) previewImg.src = row.dataset.sceneSrc;
      });
      // Klavye kullanıcıları da önizlemeyi görsün
      row.addEventListener("focus", function () {
        if (previewImg) previewImg.src = row.dataset.sceneSrc;
        if (preview) preview.style.opacity = "1";
      });
      row.addEventListener("blur", function () {
        if (preview) preview.style.opacity = "0";
      });
    });

    index.addEventListener("mousemove", function (e) {
      if (frame !== null) return;
      frame = requestAnimationFrame(function () {
        frame = null;
        var box = index.getBoundingClientRect();
        preview.style.transform =
          "translate3d(" + (e.clientX - box.left - 224) + "px," +
          (e.clientY - box.top - 150) + "px,0)";
      });
    });
    index.addEventListener("mouseenter", function () { preview.style.opacity = "1"; });
    index.addEventListener("mouseleave", function () { preview.style.opacity = "0"; });
  }

  /* ---------- 5. Çok adımlı form ----------
     Form, JavaScript olmadan da gönderilebilir: tüm alanlar sayfada
     durur, gönder düğmesi e-posta taslağı açar. JavaScript varsa
     adımlara bölünür ve alan bazlı doğrulama devreye girer. */
  var form = document.querySelector("[data-consult-form]");
  if (form) {
    var steps = Array.prototype.slice.call(form.querySelectorAll("[data-step]"));
    var bars = form.querySelectorAll(".form__progress span");
    var stepLabel = form.querySelector("[data-step-label]");
    var stepHint = form.querySelector("[data-step-hint]");
    var stepTitle = form.querySelector("[data-step-title]");
    var backBtn = form.querySelector("[data-back]");
    var nextBtn = form.querySelector("[data-next]");
    var submitBtn = form.querySelector("[data-submit]");
    var current = 0;

    var titles = steps.map(function (s) { return s.dataset.title || ""; });
    var hints = steps.map(function (s) { return s.dataset.hint || ""; });

    /* GÖRÜNEN ipuçları hiçbir alana BAĞLI DEĞİLDİ: "Tahmini bir sayı
       yeterli." ekranda duruyor ama alana odaklanan ekran okuyucu
       kullanıcısına okunmuyordu. Her .hint, bulunduğu .field'ın
       denetimine aria-describedby ile bağlanır. */
    var ipucuSay = 0;
    form.querySelectorAll(".hint").forEach(function (h) {
      var alan = h.closest(".field");
      if (!alan) return;                       /* alana ait olmayan serbest not */
      var denetim = alan.querySelector("input, select, textarea");
      if (!denetim) return;
      if (!h.id) h.id = "ipucu-" + (++ipucuSay);
      var m = denetim.getAttribute("aria-describedby") || "";
      if (m.split(/\s+/).indexOf(h.id) === -1) {
        denetim.setAttribute("aria-describedby", (m ? m + " " : "") + h.id);
      }
    });

    /* Adım kapları adsızdı: ekran okuyucu "grup" bile demiyordu. Görünen
       başlık ve ipucu, kaplara bağlanır. */
    if (stepTitle && !stepTitle.id) stepTitle.id = "adim-baslik";
    if (stepHint && !stepHint.id) stepHint.id = "adim-ipucu";
    if (stepLabel && !stepLabel.id) stepLabel.id = "adim-sayac";
    /* Sayaç kibar canlı bölge: "Adım 2 / 4" değişince duyurulur. */
    if (stepLabel) { stepLabel.setAttribute("aria-live", "polite"); stepLabel.setAttribute("aria-atomic", "true"); }
    if (stepTitle) stepTitle.setAttribute("tabindex", "-1");
    steps.forEach(function (s) {
      if (!s.getAttribute("role") && s.tagName !== "FIELDSET") s.setAttribute("role", "group");
      if (stepTitle) s.setAttribute("aria-labelledby", stepTitle.id);
      if (stepHint) s.setAttribute("aria-describedby", stepHint.id);
    });

    var clearErrors = function () {
      form.querySelectorAll(".field-error").forEach(function (n) { n.remove(); });
      form.querySelectorAll("[aria-invalid]").forEach(function (n) {
        n.removeAttribute("aria-invalid");
        /* aria-describedby'ı TÜMDEN silmek, yukarıda bağlanan ipucunu da
           koparıyordu. Yalnız hata mesajının kimliği çıkarılır. */
        var m = n.getAttribute("aria-describedby");
        if (!m) return;
        var kalan = m.split(/\s+/).filter(function (t) { return t && !/-error$/.test(t); }).join(" ");
        if (kalan) n.setAttribute("aria-describedby", kalan);
        else n.removeAttribute("aria-describedby");
      });
    };

    /* Hata, ait olduğu alanın hemen altında gösterilir ve odak oraya
       taşınır — kullanıcı hatayı aramak zorunda kalmamalı. */
    var showError = function (name, message) {
      var field = form.querySelector("#" + name);
      var host = form.querySelector('[data-error-for="' + name + '"]') ||
                 (field && field.closest(".field"));
      if (!host) return;
      var p = document.createElement("p");
      p.className = "field-error";
      p.id = name + "-error";
      p.setAttribute("role", "alert");
      p.innerHTML =
        '<svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor">' +
        '<path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 3.4a.9.9 0 01.9.9v4.3a.9.9 0 11-1.8 0V6.3a.9.9 0 01.9-.9zm0 8a1.05 1.05 0 110 2.1 1.05 1.05 0 010-2.1z"/></svg>' +
        "<span></span>";
      p.querySelector("span").textContent = message;
      host.appendChild(p);
      if (field) {
        field.setAttribute("aria-invalid", "true");
        var mevcut = field.getAttribute("aria-describedby") || "";
        if (mevcut.split(/\s+/).indexOf(p.id) === -1) {
          field.setAttribute("aria-describedby", (mevcut ? mevcut + " " : "") + p.id);
        }
        field.focus();
      }
    };

    var value = function (name) {
      var el = form.elements[name];
      if (!el) return "";
      if (el instanceof RadioNodeList || (el.length && !el.tagName)) return el.value;
      return el.type === "checkbox" ? el.checked : el.value.trim();
    };

    var validate = function (step) {
      if (step === 0 && !value("projectType"))
        return ["projectType", "Devam etmek için bir proje tipi seçin."];
      if (step === 1) {
        if (!value("area")) return ["area", "Yaklaşık alanı yazın — tahmini bir sayı yeterli."];
        if (!value("district")) return ["district", "Hangi ilçede olduğunu yazın."];
      }
      if (step === 2) {
        if (!value("budget")) return ["budget", "Bir bütçe aralığı seçin. Net rakam beklemiyoruz."];
        if (!value("timeline")) return ["timeline", "Bir zamanlama seçin."];
      }
      if (step === 3) {
        if (!value("name")) return ["name", "Adınızı yazın."];
        if (!value("phone") && !value("email"))
          return ["phone", "Size dönebilmemiz için telefon veya e-postadan en az birini yazın."];
        if (value("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")))
          return ["email", "E-posta adresi eksik görünüyor — örnek: ad@site.com"];
        if (!value("consent"))
          return ["consent", "Devam etmek için aydınlatma metnini onaylamanız gerekiyor."];
      }
      return null;
    };

    var ilkCizim = true;
    var render = function () {
      steps.forEach(function (s, i) { s.hidden = i !== current; });
      bars.forEach(function (b, i) { b.dataset.done = i <= current ? "true" : "false"; });
      if (stepLabel) stepLabel.textContent = "Adım " + (current + 1) + " / " + steps.length;
      if (stepHint) stepHint.textContent = hints[current];
      if (stepTitle) stepTitle.textContent = titles[current];
      if (backBtn) backBtn.hidden = current === 0;
      if (nextBtn) nextBtn.hidden = current === steps.length - 1;
      if (submitBtn) submitBtn.hidden = current !== steps.length - 1;
      /* Adım değiştiğinde odak "Devam" düğmesinde kalıyordu: ekranda
         bambaşka alanlar belirirken ekran okuyucuya hiçbir şey
         duyurulmuyordu. Odak yeni adımın başlığına taşınır; başlık
         okunur, sonraki Tab yeni adımın ilk alanına gider. İlk çizimde
         yapılmaz, yoksa sayfa açılışında odak çalınır. */
      if (!ilkCizim && stepTitle) {
        try { stepTitle.focus({ preventScroll: true }); } catch (e) { stepTitle.focus(); }
      }
      ilkCizim = false;
    };

    if (nextBtn) nextBtn.addEventListener("click", function () {
      clearErrors();
      var problem = validate(current);
      if (problem) return showError(problem[0], problem[1]);
      current = Math.min(current + 1, steps.length - 1);
      render();
    });
    if (backBtn) backBtn.addEventListener("click", function () {
      clearErrors();
      current = Math.max(current - 1, 0);
      render();
    });

    form.addEventListener("submit", function (e) {
      clearErrors();
      var problem = validate(3);
      if (problem) { e.preventDefault(); return showError(problem[0], problem[1]); }
      // Sunucu yok: yanıtlar düzenli bir e-posta taslağına dönüştürülür.
      e.preventDefault();
      var labelOf = function (name) {
        var el = form.querySelector('input[name="' + name + '"]:checked');
        return el ? el.closest(".option").textContent.trim() : "—";
      };
      var body = [
        "Proje tipi: " + labelOf("projectType"),
        "Yaklaşık alan: " + value("area") + " m²",
        "Bölge: " + value("district"),
        "Bütçe aralığı: " + labelOf("budget"),
        "Zamanlama: " + labelOf("timeline"),
        "",
        "Ad soyad: " + value("name"),
        "Telefon: " + (value("phone") || "—"),
        "E-posta: " + (value("email") || "—"),
        "",
        "Notlar:",
        value("notes") || "—",
      ].join("\n");
      window.location.href =
        "mailto:" + form.dataset.consultForm +
        "?subject=" + encodeURIComponent("Tasarım görüşmesi talebi") +
        "&body=" + encodeURIComponent(body);
    });

    render();
  }

  /* ---------- 6. Proje filtreleri ---------- */
  var filters = document.querySelector("[data-filters]");
  if (filters) {
    var cards = document.querySelectorAll("[data-category]");
    var count = document.querySelector("[data-count]");
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      var want = btn.dataset.filter;
      filters.querySelectorAll(".filter").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      var shown = 0;
      cards.forEach(function (card) {
        var match = want === "*" || card.dataset.category === want;
        card.hidden = !match;
        if (match) shown++;
      });
      if (count) count.textContent = shown + " proje gösteriliyor";
    });
  }
})();
