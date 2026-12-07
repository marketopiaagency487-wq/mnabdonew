"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { OFFER, SITE, UNIT_OPTIONS, waLink } from "@/lib/config";
import { trackForm } from "@/lib/track";

type LeadOpts = { source: string; unit?: string; title?: string; sub?: string; cta?: string };
const Ctx = createContext<(o: LeadOpts) => void>(() => {});

const DEFAULT_TITLE = "اعرف الأسعار والوحدات المتاحة";
const DEFAULT_SUB = "سيب اسمك ورقمك وهنبعتلك قائمة الأسعار وتفاصيل العرض على واتساب.";

export function LeadProvider({ children }: { children: ReactNode }) {
  const [opts, setOpts] = useState<LeadOpts | null>(null);
  const typing = useRef(false);

  const open = useCallback((o: LeadOpts) => setOpts(o), []);

  // بوب أب تلقائي: بعد 16 ثانية أو 55% سكرول — مرة واحدة في السيشن، ومش وقت الكتابة
  useEffect(() => {
    let shown = false;
    const show = () => {
      if (shown || typing.current) return;
      try {
        if (sessionStorage.getItem("mm_popup")) return;
        sessionStorage.setItem("mm_popup", "1");
      } catch {}
      shown = true;
      setOpts((cur) => cur ?? {
        source: "auto-popup",
        title: OFFER.active ? `${OFFER.title} ${OFFER.highlight}` : DEFAULT_TITLE,
        sub: "تفاصيل العرض وقائمة الأسعار تبعتلك على واتساب.",
        cta: "ابعتلي التفاصيل",
      });
    };
    const t = setTimeout(show, 16000);
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (h > 0 && scrollY / h >= 0.55) show();
    };
    const onFocus = (e: FocusEvent) => {
      typing.current = (e.target as HTMLElement)?.tagName === "INPUT";
    };
    const onBlur = () => (typing.current = false);
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onBlur);
    return () => {
      clearTimeout(t);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onBlur);
    };
  }, []);

  useEffect(() => {
    if (!opts) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpts(null);
    addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [opts]);

  return (
    <Ctx.Provider value={open}>
      {children}
      {opts && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 px-4 backdrop-blur-sm"
          onClick={() => setOpts(null)}
          role="dialog"
          aria-modal="true"
          aria-label={opts.title ?? DEFAULT_TITLE}
        >
          <div
            className="cut relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-cream p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="إغلاق"
              onClick={() => setOpts(null)}
              className="absolute left-3 top-3 grid size-9 place-items-center rounded-full text-ink/50 hover:bg-ink/5"
            >
              <X className="size-5" />
            </button>
            <h3 className="pl-8 text-2xl font-bold leading-snug text-navy">{opts.title ?? DEFAULT_TITLE}</h3>
            <p className="mb-5 mt-1.5 text-sm leading-relaxed text-ink/65">{opts.sub ?? DEFAULT_SUB}</p>
            <LeadForm source={opts.source} unit={opts.unit} cta={opts.cta} idPrefix="m" />
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

export function LeadButton({
  children,
  className = "",
  ...o
}: LeadOpts & { children: ReactNode; className?: string }) {
  const open = useContext(Ctx);
  return (
    <button type="button" onClick={() => open(o)} className={className}>
      {children}
    </button>
  );
}

function utm() {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
  const out: Record<string, string> = {};
  keys.forEach((k) => {
    const v = p.get(k);
    if (v) out[k] = v;
  });
  return out;
}

export function LeadForm({
  source,
  unit,
  cta = "ابعتلي الأسعار",
  idPrefix,
}: {
  source: string;
  unit?: string;
  cta?: string;
  idPrefix: string;
}) {
  const initial = UNIT_OPTIONS.find((u) => u.key === unit || u.label === unit)?.key ?? "";
  const [choice, setChoice] = useState(initial);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    const fd = new FormData(e.currentTarget);
    if (fd.get("botcheck")) return;
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").replace(/[^\d+]/g, "");
    if (name.length < 2) return setErr("اكتب اسمك من فضلك");
    if (phone.replace(/\D/g, "").length < 8) return setErr("اكتب رقم موبايل صحيح");

    const projectLabel = UNIT_OPTIONS.find((u) => u.key === choice)?.label ?? "لم يحدد";

    if (!SITE.web3formsKey) {
      trackForm();
      location.href = waLink(`مرحباً، أنا ${name} — رقمي ${phone}. أريد أسعار: ${projectLabel}`);
      return;
    }

    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject: `Lead جديد — مدينة مصر — ${projectLabel}`,
          from_name: "Madinet Masr Projects Landing",
          name,
          phone,
          project: projectLabel,
          source,
          page: location.pathname,
          ...utm(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        location.href = "/thank-you/"; // الكونفرجن بيتسجل في صفحة الشكر
      } else {
        setErr("حصلت مشكلة — جرّب تاني أو كلمنا واتساب");
        setSending(false);
      }
    } catch {
      setErr("تعذر الإرسال — اتأكد من الإنترنت");
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink/70">المشروع اللي يهمك</legend>
        <div className="grid grid-cols-2 gap-2">
          {UNIT_OPTIONS.map((u, i) => (
            <button
              key={u.key}
              type="button"
              onClick={() => setChoice(u.key)}
              aria-pressed={choice === u.key}
              className={`rounded-lg border px-2 py-2.5 text-sm font-semibold transition ${
                i === UNIT_OPTIONS.length - 1 && UNIT_OPTIONS.length % 2 ? "col-span-2" : ""
              } ${
                choice === u.key
                  ? "border-navy bg-navy text-white"
                  : "border-ink/15 bg-white text-navy hover:border-navy/40"
              }`}
            >
              {u.label}
            </button>
          ))}
        </div>
      </fieldset>
      <label htmlFor={`${idPrefix}-name`} className="sr-only">الاسم</label>
      <input
        id={`${idPrefix}-name`}
        name="name"
        autoComplete="name"
        placeholder="الاسم"
        className="w-full rounded-lg border border-ink/15 bg-white px-4 py-3.5 text-base text-ink placeholder:text-ink/40 focus:border-navy focus:outline-none"
      />
      <label htmlFor={`${idPrefix}-phone`} className="sr-only">رقم الموبايل</label>
      <input
        id={`${idPrefix}-phone`}
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        dir="ltr"
        placeholder="رقم الموبايل / واتساب"
        className="w-full rounded-lg border border-ink/15 bg-white px-4 py-3.5 text-right text-base text-ink placeholder:text-ink/40 focus:border-navy focus:outline-none"
      />
      {err && <p className="text-sm font-semibold text-offer">{err}</p>}
      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-lg bg-green px-5 py-4 text-base font-bold text-white transition hover:bg-leaf disabled:opacity-60"
      >
        {sending ? "جاري الإرسال..." : cta}
      </button>
      <p className="text-center text-[11px] leading-relaxed text-ink/50">
        بياناتك بتستخدم بس للتواصل معاك بخصوص طلبك —{" "}
        <a href="/privacy/" className="underline">سياسة الخصوصية</a>
      </p>
    </form>
  );
}
