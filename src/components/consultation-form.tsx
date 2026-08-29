"use client";

import { useEffect, useRef, useState } from "react";
import { budgetRanges, projectTypes, timelines } from "@/content/form";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Çok adımlı danışmanlık formu — BRAND.md §11

   Tek kutulu "mesajınız" formu en düşük nitelikli talebi çeker.
   Dört adım, hem talebi niteler hem de stüdyonun seçici olduğunu ima eder.

   GÖNDERİM: Statik sitede sunucu yoktur. `NEXT_PUBLIC_FORM_ENDPOINT`
   tanımlıysa (Formspree, Web3Forms vb.) oraya POST edilir; tanımlı
   değilse form, tüm yanıtları düzenli biçimde taşıyan bir e-posta
   taslağı açar. Böylece site, entegrasyon yapılmadan da çalışır.
   ------------------------------------------------------------------ */

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

/** Hata, ait olduğu alanla birlikte tutulur.
 *  Böylece mesaj alanın hemen altında gösterilebilir, `aria-describedby`
 *  ile bağlanabilir ve odak doğrudan hatalı alana taşınabilir. */
type FieldError = { field: string; message: string } | null;

type FormState = {
  projectType: string;
  area: string;
  district: string;
  budget: string;
  timeline: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  consent: boolean;
};

const EMPTY: FormState = {
  projectType: "",
  area: "",
  district: "",
  budget: "",
  timeline: "",
  name: "",
  phone: "",
  email: "",
  notes: "",
  consent: false,
};

const STEPS = [
  { title: "Proje tipi", hint: "Hangi alandan bahsediyoruz?" },
  { title: "Alan ve konum", hint: "Ölçek ve bölge" },
  { title: "Bütçe ve zamanlama", hint: "Beklentiyi baştan hizalayalım" },
  { title: "İletişim", hint: "Size nasıl dönelim?" },
];

export function ConsultationForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(EMPTY);
  const [error, setError] = useState<FieldError>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setData((current) => ({ ...current, [key]: value }));
    setError(null);
  };

  /** Adım bazlı doğrulama. Hata mesajı yalnızca sorunu değil,
   *  nasıl düzeltileceğini de söyler (kural: error-clarity). */
  const validate = (index: number): FieldError => {
    const err = (field: string, message: string) => ({ field, message });

    if (index === 0 && !data.projectType)
      return err("projectType", "Devam etmek için bir proje tipi seçin.");

    if (index === 1) {
      if (!data.area.trim())
        return err("area", "Yaklaşık alanı yazın — tahmini bir sayı yeterli.");
      if (!data.district.trim())
        return err("district", "Hangi ilçede olduğunu yazın.");
    }

    if (index === 2) {
      if (!data.budget)
        return err("budget", "Bir bütçe aralığı seçin. Net rakam beklemiyoruz.");
      if (!data.timeline) return err("timeline", "Bir zamanlama seçin.");
    }

    if (index === 3) {
      if (!data.name.trim()) return err("name", "Adınızı yazın.");
      if (!data.phone.trim() && !data.email.trim())
        return err(
          "phone",
          "Size dönebilmemiz için telefon veya e-postadan en az birini yazın.",
        );
      if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        return err("email", "E-posta adresi eksik görünüyor — örnek: ad@site.com");
      if (!data.consent)
        return err(
          "consent",
          "Devam etmek için aydınlatma metnini onaylamanız gerekiyor.",
        );
    }

    return null;
  };

  /* Doğrulama hatasında odak, hatalı alana taşınır. Kural: kullanıcı
     hatayı görmek için formu yukarı kaydırmak zorunda kalmamalı. */
  useEffect(() => {
    if (!error) return;
    const node = document.getElementById(error.field);
    node?.focus({ preventScroll: false });
  }, [error]);

  const next = () => {
    const problem = validate(step);
    if (problem) return setError(problem);
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  };

  const back = () => {
    setError(null);
    setStep((current) => Math.max(current - 1, 0));
  };

  /** Hatalı alanın erişilebilirlik nitelikleri. */
  const fieldAria = (name: string) =>
    error?.field === name
      ? ({ "aria-invalid": true, "aria-describedby": `${name}-error` } as const)
      : {};

  /** O alana ait hata mesajı (yoksa undefined). */
  const errorFor = (name: string) =>
    error?.field === name ? error.message : undefined;

  const labelOf = (
    list: readonly { value: string; label: string }[],
    value: string,
  ) => list.find((item) => item.value === value)?.label ?? value;

  const buildSummary = () =>
    [
      `Proje tipi: ${labelOf(projectTypes, data.projectType)}`,
      `Yaklaşık alan: ${data.area} m²`,
      `Bölge: ${data.district}`,
      `Bütçe aralığı: ${labelOf(budgetRanges, data.budget)}`,
      `Zamanlama: ${labelOf(timelines, data.timeline)}`,
      "",
      `Ad soyad: ${data.name}`,
      `Telefon: ${data.phone || "—"}`,
      `E-posta: ${data.email || "—"}`,
      "",
      "Notlar:",
      data.notes || "—",
    ].join("\n");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const problem = validate(3);
    if (problem) return setError(problem);

    setStatus("sending");

    // Entegrasyon tanımlıysa doğrudan gönder.
    if (ENDPOINT) {
      try {
        const response = await fetch(ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ ...data, summary: buildSummary() }),
        });
        if (!response.ok) throw new Error("Gönderim başarısız");
        setStatus("sent");
        return;
      } catch {
        setStatus("idle");
        setError({
          field: "submit",
          message:
            "Form gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin ya da doğrudan telefonla ulaşın.",
        });
        return;
      }
    }

    // Entegrasyon yoksa e-posta taslağı aç — site yine de çalışır.
    const subject = `Tasarım görüşmesi talebi — ${labelOf(projectTypes, data.projectType)}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(buildSummary())}`;
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="bg-sand-200 p-10 text-center lg:p-14">
        <p className="eyebrow mb-5">Talebiniz alındı</p>
        <h2 className="text-3xl text-forest-900">Teşekkürler, {data.name}</h2>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-ink-soft">
          Talebinizi bir peyzaj mimarımız inceleyecek ve iki iş günü içinde
          dönüş yapacağız. Acil bir konu varsa doğrudan arayabilirsiniz.
        </p>
        <a
          href={`tel:${site.phoneHref}`}
          className="mt-8 inline-flex rounded-full border border-forest-900/25 px-7 py-3.5 text-forest-900 transition-colors duration-300 hover:bg-forest-900 hover:text-sand-100"
        >
          {site.phone}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-sand-200 p-8 lg:p-12">
      {/* İlerleme göstergesi */}
      <div className="mb-10">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">
            Adım {step + 1} / {STEPS.length}
          </p>
          <p className="text-[0.8125rem] text-sage-700">{STEPS[step].hint}</p>
        </div>

        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {STEPS.map((item, index) => (
            <span
              key={item.title}
              className={cn(
                "h-0.5 flex-1 rounded-full transition-colors duration-500",
                index <= step ? "bg-brass-500" : "bg-forest-900/15",
              )}
            />
          ))}
        </div>

        <h2 className="mt-7 text-3xl text-forest-900">{STEPS[step].title}</h2>
      </div>

      {/* 1 — Proje tipi */}
      {step === 0 ? (
        <fieldset>
          <legend className="sr-only">Proje tipi seçin</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {projectTypes.map((type, index) => (
              <label
                key={type.value}
                className={cn(
                  "cursor-pointer rounded-sm border p-5 transition-all duration-300",
                  data.projectType === type.value
                    ? "border-forest-900 bg-paper"
                    : "border-forest-900/15 hover:border-forest-900/40",
                )}
              >
                <input
                  id={index === 0 ? "projectType" : undefined}
                  type="radio"
                  name="projectType"
                  value={type.value}
                  checked={data.projectType === type.value}
                  onChange={(event) => update("projectType", event.target.value)}
                  {...fieldAria("projectType")}
                  className="sr-only"
                />
                <span className="text-[0.9375rem] text-forest-900">
                  {type.label}
                </span>
              </label>
            ))}
          </div>
          {errorFor("projectType") ? (
            <FieldError id="projectType-error" message={errorFor("projectType")!} />
          ) : null}
        </fieldset>
      ) : null}

      {/* 2 — Alan ve konum */}
      {step === 1 ? (
        <div className="space-y-7">
          <Field
            id="area"
            label="Yaklaşık alan (m²)"
            hint="Tahmini bir sayı yeterli."
            required
            error={errorFor("area")}
          >
            <input
              id="area"
              type="text"
              inputMode="numeric"
              required
              value={data.area}
              onChange={(event) => update("area", event.target.value)}
              placeholder="Örn. 450"
              {...fieldAria("area")}
              className={inputClass}
            />
          </Field>

          <Field
            id="district"
            label="İlçe / bölge"
            required
            error={errorFor("district")}
          >
            <input
              id="district"
              type="text"
              required
              autoComplete="address-level2"
              value={data.district}
              onChange={(event) => update("district", event.target.value)}
              placeholder="Örn. Beykoz"
              {...fieldAria("district")}
              className={inputClass}
            />
          </Field>
        </div>
      ) : null}

      {/* 3 — Bütçe ve zamanlama */}
      {step === 2 ? (
        <div className="space-y-9">
          <fieldset>
            <legend className="mb-4 block text-[0.9375rem] font-medium text-forest-900">
              Uygulama dahil bütçe aralığınız
            </legend>
            <p className="mb-4 text-[0.875rem] leading-relaxed text-ink-soft">
              Bunu, doğru ölçekte bir öneri hazırlayabilmek için soruyoruz.
              Net bir rakam beklemiyoruz.
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {budgetRanges.map((range, index) => (
                <OptionCard
                  key={range.value}
                  id={index === 0 ? "budget" : undefined}
                  name="budget"
                  option={range}
                  checked={data.budget === range.value}
                  onChange={(value) => update("budget", value)}
                />
              ))}
            </div>
            {errorFor("budget") ? (
              <FieldError id="budget-error" message={errorFor("budget")!} />
            ) : null}
          </fieldset>

          <fieldset>
            <legend className="mb-4 block text-[0.9375rem] font-medium text-forest-900">
              Ne zaman başlamayı düşünüyorsunuz?
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {timelines.map((timeline, index) => (
                <OptionCard
                  key={timeline.value}
                  id={index === 0 ? "timeline" : undefined}
                  name="timeline"
                  option={timeline}
                  checked={data.timeline === timeline.value}
                  onChange={(value) => update("timeline", value)}
                />
              ))}
            </div>
            {errorFor("timeline") ? (
              <FieldError id="timeline-error" message={errorFor("timeline")!} />
            ) : null}
          </fieldset>
        </div>
      ) : null}

      {/* 4 — İletişim */}
      {step === 3 ? (
        <div className="space-y-7">
          <Field id="name" label="Ad soyad" required error={errorFor("name")}>
            <input
              id="name"
              type="text"
              autoComplete="name"
              required
              value={data.name}
              onChange={(event) => update("name", event.target.value)}
              {...fieldAria("name")}
              className={inputClass}
            />
          </Field>

          <p className="text-[0.875rem] text-ink-soft">
            Telefon ve e-postadan <strong className="font-medium text-forest-900">en az birini</strong> doldurun.
          </p>

          <div className="grid gap-7 sm:grid-cols-2">
            <Field id="phone" label="Telefon" error={errorFor("phone")}>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={data.phone}
                onChange={(event) => update("phone", event.target.value)}
                placeholder="05XX XXX XX XX"
                {...fieldAria("phone")}
                className={inputClass}
              />
            </Field>

            <Field id="email" label="E-posta" error={errorFor("email")}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={data.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="ad@site.com"
                {...fieldAria("email")}
                className={inputClass}
              />
            </Field>
          </div>

          <Field
            id="notes"
            label="Eklemek istedikleriniz"
            hint="İsteğe bağlı — bahçeyi nasıl kullanmak istediğiniz bizim için en değerli bilgi."
          >
            <textarea
              id="notes"
              rows={4}
              value={data.notes}
              onChange={(event) => update("notes", event.target.value)}
              className={cn(inputClass, "resize-y")}
            />
          </Field>

          <label className="flex cursor-pointer items-start gap-3.5">
            <input
              id="consent"
              type="checkbox"
              required
              checked={data.consent}
              onChange={(event) => update("consent", event.target.checked)}
              {...fieldAria("consent")}
              className="mt-1 h-5 w-5 shrink-0 accent-[#1F2E23]"
            />
            <span className="text-[0.875rem] leading-relaxed text-ink-soft">
              Verdiğim bilgilerin talebimin değerlendirilmesi amacıyla
              işlenmesini kabul ediyorum.{" "}
              <a
                href="/gizlilik/"
                className="border-b border-brass-500/40 text-forest-900"
              >
                Aydınlatma metni
              </a>
            </span>
          </label>

          {errorFor("consent") ? (
            <FieldError id="consent-error" message={errorFor("consent")!} />
          ) : null}

          <p className="text-[0.8125rem] text-ink-soft">
            <span aria-hidden="true" className="text-[#8C3A2B]">*</span> ile
            işaretli alanlar zorunludur.
          </p>
        </div>
      ) : null}

      {/* Alan hataları alanlarının yanında gösterilir; burada yalnızca
          gönderim sırasındaki genel hata kalır. */}
      {error?.field === "submit" ? (
        <p role="alert" className="mt-7 flex gap-2.5 text-[0.875rem] text-[#8C3A2B]">
          <ErrorIcon />
          <span>{error.message}</span>
        </p>
      ) : null}

      <div className="mt-10 flex items-center justify-between gap-4">
        {step > 0 ? (
          <button
            type="button"
            onClick={back}
            className="text-[0.9375rem] text-ink-soft transition-colors duration-300 hover:text-forest-900"
          >
            ← Geri
          </button>
        ) : (
          <span />
        )}

        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="rounded-full bg-forest-900 px-8 py-3.5 text-[0.9375rem] text-sand-100 transition-colors duration-300 hover:bg-forest-800"
          >
            Devam
          </button>
        ) : (
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-full bg-forest-900 px-8 py-3.5 text-[0.9375rem] text-sand-100 transition-colors duration-300 hover:bg-forest-800 disabled:opacity-60"
          >
            {status === "sending" ? "Gönderiliyor…" : "Görüşme talebini gönder"}
          </button>
        )}
      </div>
    </form>
  );
}

/** Hata metni. Renk tek başına anlam taşımamalı (kural: color-not-only),
 *  bu yüzden ikonla birlikte gösterilir. */
function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="mt-0.5 h-4 w-4 shrink-0"
      fill="currentColor"
    >
      <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 3.4a.9.9 0 01.9.9v4.3a.9.9 0 11-1.8 0V6.3a.9.9 0 01.9-.9zm0 8a1.05 1.05 0 110 2.1 1.05 1.05 0 010-2.1z" />
    </svg>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="mt-2.5 flex gap-2 text-[0.875rem] text-[#8C3A2B]"
    >
      <ErrorIcon />
      <span>{message}</span>
    </p>
  );
}

/** Zorunlu alan işareti. Yıldız ekran okuyucudan gizlenir; zorunluluk
 *  bilgisi girdinin `required` niteliğiyle zaten iletilir. */
function Req() {
  return (
    <span aria-hidden="true" className="ml-1 text-[#8C3A2B]">
      *
    </span>
  );
}

const inputClass =
  "w-full rounded-sm border border-forest-900/20 bg-paper px-4 py-3.5 text-[0.9375rem] text-ink outline-none transition-colors duration-300 placeholder:text-sage-400 focus:border-forest-900";

function Field({
  id,
  label,
  hint,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2.5 block text-[0.9375rem] font-medium text-forest-900"
      >
        {label}
        {required ? <Req /> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mb-3 text-[0.875rem] text-ink-soft">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? <FieldError id={`${id}-error`} message={error} /> : null}
    </div>
  );
}

function OptionCard({
  name,
  option,
  checked,
  onChange,
  id,
}: {
  name: string;
  option: { value: string; label: string };
  checked: boolean;
  onChange: (value: string) => void;
  /** Grubun ilk seçeneğine verilir; doğrulama hatasında odak buraya taşınır. */
  id?: string;
}) {
  return (
    <label
      className={cn(
        "cursor-pointer rounded-sm border p-4 transition-all duration-300",
        checked
          ? "border-forest-900 bg-paper"
          : "border-forest-900/15 hover:border-forest-900/40",
      )}
    >
      <input
        id={id}
        type="radio"
        name={name}
        value={option.value}
        checked={checked}
        onChange={(event) => onChange(event.target.value)}
        className="sr-only"
      />
      <span className="text-[0.9375rem] text-forest-900">{option.label}</span>
    </label>
  );
}
