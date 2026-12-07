"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { SITE } from "@/lib/config";
import { trackCall } from "@/lib/track";
import { LeadButton } from "./lead";
import { WaLink, WhatsAppIcon } from "./ui";

const NAV: [string, string][] = [
  ["#offer", "العرض"],
  ["/sarai/", "سراي"],
  ["/tajcity/", "تاج سيتي"],
  ["/butterfly/", "ذا باترفلاي"],
  ["#payment", "السداد"],
  ["#location", "الموقع"],
  ["#faq", "أسئلة شائعة"],
];

export function Header({ nav = NAV, sub = "مشروعات مدينة مصر" }: { nav?: [string, string][]; sub?: string }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const dark = solid || open;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        dark ? "bg-cream/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20">
        <a href="/" className="min-w-0 leading-tight">
          <span className={`block whitespace-nowrap font-latin text-[17px] font-semibold tracking-[0.1em] sm:text-2xl sm:tracking-[0.14em] ${dark ? "text-navy" : "text-white"}`}>
            {SITE.brand.toUpperCase()}
          </span>
          <span className={`block truncate text-[10px] sm:text-[11px] ${dark ? "text-ink/55" : "text-white/70"}`}>
            {SITE.brandRole} · {sub}
          </span>
        </a>
        <nav className={`hidden items-center gap-6 text-sm font-semibold lg:flex ${dark ? "text-navy" : "text-white/90"}`}>
          {nav.map(([h, l]) => (
            <a key={h} href={h} className="transition hover:text-gold">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${SITE.phoneIntl}`}
            onClick={trackCall}
            className={`hidden items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-bold sm:flex ${
              dark ? "border-navy/25 text-navy" : "border-white/40 text-white"
            }`}
          >
            <Phone className="size-4" aria-hidden />
            <span dir="ltr">{SITE.phone}</span>
          </a>
          <LeadButton source="header" className="rounded-lg bg-green px-4 py-2.5 text-sm font-bold text-white transition hover:bg-leaf">
            اعرف الأسعار
          </LeadButton>
          <button
            aria-label="القائمة"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`grid size-10 place-items-center rounded-lg lg:hidden ${dark ? "text-navy" : "text-white"}`}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-ink/10 bg-cream px-4 pb-3 lg:hidden">
          {nav.map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-ink/5 py-3 font-semibold text-navy last:border-0">
              {l}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function FloatingContact() {
  return (
    <>
      <div className="fixed bottom-6 left-5 z-40 hidden flex-col gap-3 md:flex">
        <WaLink className="wa-pulse grid size-14 place-items-center rounded-full bg-wa text-white shadow-lg">
          <WhatsAppIcon className="size-7" />
          <span className="sr-only">واتساب</span>
        </WaLink>
        <a
          href={`tel:${SITE.phoneIntl}`}
          onClick={trackCall}
          aria-label="اتصال"
          className="grid size-14 place-items-center rounded-full bg-navy text-white shadow-lg"
        >
          <Phone className="size-6" />
        </a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="grid h-[60px] grid-cols-3 text-sm font-bold text-white">
          <a href={`tel:${SITE.phoneIntl}`} onClick={trackCall} className="flex items-center justify-center gap-1.5">
            <Phone className="size-4" /> اتصال
          </a>
          <WaLink className="flex items-center justify-center gap-1.5 bg-wa">
            <WhatsAppIcon className="size-4" /> واتساب
          </WaLink>
          <LeadButton source="mobile-bar" className="flex items-center justify-center bg-green">
            اعرف الأسعار
          </LeadButton>
        </div>
      </div>
    </>
  );
}

export function CookieConsent() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      setShow(!localStorage.getItem("mm_cookies"));
    } catch {}
  }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-x-3 bottom-[72px] z-50 rounded-xl border border-ink/10 bg-white p-4 text-sm text-ink/70 shadow-2xl md:inset-x-auto md:bottom-6 md:right-6 md:max-w-sm">
      بنستخدم ملفات تعريف الارتباط (Cookies) لتحسين تجربتك وقياس أداء الإعلانات.{" "}
      <a href="/privacy/" className="font-semibold text-blue underline">سياسة الخصوصية</a>
      <button
        onClick={() => {
          try {
            localStorage.setItem("mm_cookies", "1");
          } catch {}
          setShow(false);
        }}
        className="mt-3 w-full rounded-lg bg-navy py-2.5 font-bold text-white"
      >
        موافق
      </button>
    </div>
  );
}
