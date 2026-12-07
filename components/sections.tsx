import Image from "next/image";
import { ChevronDown, Download } from "lucide-react";
import { DEV_TIMELINE, DEVELOPER, FAQ, PRICING, PROJECTS, SITE } from "@/lib/config";
import { LeadButton, LeadForm } from "./lead";
import { CallLink, Eyebrow, Reveal, WaLink, WhatsAppIcon } from "./ui";

/* لوجو المطوّر — بيظهر كتعريف بالمطوّر بس، مش كلوجو للموقع */
export function DevLogo({ white = false, className = "h-14 w-auto" }: { white?: boolean; className?: string }) {
  return (
    <Image
      src={white ? DEVELOPER.logoWhite : DEVELOPER.logo}
      alt={`شعار ${DEVELOPER.name} — المطوّر`}
      width={766}
      height={648}
      className={className}
    />
  );
}

export function DevBadge() {
  return (
    <div className="mt-6 flex w-fit items-center gap-3 rounded-xl bg-white/95 px-3 py-2 text-ink shadow-lg">
      <DevLogo className="h-14 w-auto" />
      <span className="border-r border-ink/15 pr-3 text-xs leading-tight text-ink/60">
        المطوّر
        <span className="block font-bold text-navy">{DEVELOPER.name}</span>
      </span>
    </div>
  );
}

export function Brochure({ img, name, unit }: { img: string; name: string; unit?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl bg-navy">
          <Image src={img} alt={`بروشور ${name}`} fill sizes="100vw" className="-z-20 object-cover blur-[2px]" />
          <div className="absolute inset-0 -z-10 bg-navy/75" />
          <div className="flex min-h-[360px] flex-col items-center justify-center px-5 py-14 text-center text-white">
            <p className="font-latin text-sm font-semibold tracking-[0.3em] text-sky">BROCHURE · PRICE LIST</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">بروشور وقائمة أسعار {name}</h2>
            <p className="mt-3 max-w-lg text-white/80">استلم البروشور وقائمة الأسعار الحالية والمساحات المتاحة على واتساب.</p>
            <LeadButton
              source="brochure"
              unit={unit}
              title={`بروشور ${name}`}
              sub="اكتب رقم الواتساب وهنبعتلك البروشور وقائمة الأسعار."
              cta="ابعتلي البروشور"
              className="mt-7 flex items-center gap-2 rounded-lg bg-white px-6 py-4 font-bold text-navy transition hover:bg-cream"
            >
              <Download className="size-5" aria-hidden /> حمّل البروشور
            </LeadButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Bento({ items, title }: { items: [string, string][]; title: string }) {
  const n = items.length;
  return (
    <section id="gallery" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <Eyebrow>معرض الصور</Eyebrow>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">{title}</h2>
        </Reveal>
        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] lg:grid-cols-4">
          {items.map(([src, alt], i) => {
            const last = i === n - 1;
            // 4 صور: كبيرة + 2 + عريضة — 6 صور: كبيرة + 4 + عريضة
            const cls =
              i === 0
                ? "col-span-2 row-span-2"
                : n === 3
                  ? "col-span-2"
                  : last && n % 2 === 0
                    ? n === 4
                      ? "col-span-2"
                      : "col-span-2 lg:col-span-4"
                    : "";
            return (
              <figure key={src} className={`relative overflow-hidden rounded-2xl ${cls}`}>
                <Image src={src} alt={alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-105" />
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Developer() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:items-center">
        <Reveal>
          <div className="cut grid place-items-center rounded-2xl bg-white p-10 ring-1 ring-ink/5">
            <DevLogo className="h-40 w-auto" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <Eyebrow>المطوّر</Eyebrow>
            <h2 className="text-3xl font-bold text-navy sm:text-4xl">{DEVELOPER.name}</h2>
            <p className="mt-4 max-w-3xl leading-loose text-ink/75">
              تأسست سنة 1959 لتطوير مدينة نصر، ومقيّدة في البورصة المصرية من 1996. من مشروعاتها في شرق القاهرة: تاج سيتي وسراي وذا باترفلاي.
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {DEV_TIMELINE.map(([y, t], i) => (
              <Reveal key={y} delay={i * 70}>
                <div className="h-full rounded-2xl bg-white p-5 ring-1 ring-ink/5">
                  <p className="font-latin text-3xl font-semibold text-gold">{y}</p>
                  <p className="mt-1 text-sm text-ink/70">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ idx, title }: { idx?: number[]; title: string }) {
  const items = idx ? idx.map((i) => FAQ[i]) : FAQ.slice(0, 9);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <Eyebrow>أسئلة شائعة</Eyebrow>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">{title}</h2>
        </Reveal>
        <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {items.map((f, i) => (
            <details key={f.q} className="group py-1" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-navy [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-base font-bold sm:text-lg">{f.q}</h3>
                <ChevronDown className="size-5 shrink-0 transition group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pb-5 leading-loose text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OtherProjects({ except }: { except?: string }) {
  const list = PROJECTS.filter((p) => p.id !== except);
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <Eyebrow>{except ? "مشروعات تانية من مدينة مصر" : "المشروعات"}</Eyebrow>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">{except ? "قارن قبل ما تختار" : "اختار المشروع اللي يناسبك"}</h2>
        </Reveal>
        <div className={`mt-10 grid gap-5 ${list.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <a href={`/${p.id}/`} className="group block overflow-hidden rounded-2xl bg-white ring-1 ring-ink/5">
                <div className="relative aspect-[16/10]">
                  <Image src={p.img} alt={p.alt} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute right-3 top-3 rounded-md bg-navy/85 px-2.5 py-1 font-latin text-xs font-semibold tracking-[0.2em] text-sky">{p.latin}</span>
                </div>
                <div className="flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="text-xs font-semibold text-blue">{p.area}</p>
                    <h3 className="mt-1 text-lg font-bold text-navy">{p.name}</h3>
                    <p className="mt-1 text-sm text-ink/60">تبدأ من حوالي <span dir="ltr">{p.startM}</span> مليون</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-green px-4 py-2.5 text-sm font-bold text-white transition group-hover:bg-leaf">
                    صفحة المشروع ←
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ img, name, unit, line }: { img: string; name: string; unit?: string; line?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Image src={img} alt={name} fill sizes="100vw" className="-z-10 object-cover opacity-25" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <Eyebrow light>ابدأ دلوقتي</Eyebrow>
          <h2 className="text-3xl font-bold leading-snug sm:text-5xl">احجز وحدتك في {name}</h2>
          <p className="mt-4 text-lg text-white/80">
            {line ?? (
              <>
                من <span dir="ltr">{PRICING.startFromM}</span> مليون • مقدم من {PRICING.downFromPct}% • تقسيط لحد {PRICING.maxYearsResidential} سنة
              </>
            )}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <WaLink msg={`مرحباً، أريد أسعار ${name}`} className="flex items-center gap-2 rounded-lg bg-wa px-5 py-3.5 font-bold text-white">
              <WhatsAppIcon /> واتساب
            </WaLink>
            <CallLink className="flex items-center gap-2 rounded-lg border border-white/50 px-5 py-3.5 font-bold" />
          </div>
        </div>
        <div className="cut rounded-2xl bg-cream p-5 text-ink shadow-2xl sm:p-7">
          <h3 className="text-2xl font-bold text-navy">سجّل وهنتواصل معاك</h3>
          <p className="mb-5 mt-1.5 text-sm text-ink/65">مستشار متخصص في {name} هيرد على كل أسئلتك.</p>
          <LeadForm source="final" unit={unit} idPrefix="f" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-sm text-white/60">
      <div className="mx-auto max-w-7xl space-y-5 px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-latin text-2xl font-semibold tracking-[0.14em] text-white">{SITE.brand.toUpperCase()}</p>
            <p className="mt-1 text-white/60">{SITE.brandRole} — {SITE.address}</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/" className="hover:text-sky">الرئيسية</a>
            {PROJECTS.map((p) => (
              <a key={p.id} href={`/${p.id}/`} className="hover:text-sky">{p.short}</a>
            ))}
            <a href="/about/" className="hover:text-sky">من نحن</a>
            <a href="/privacy/" className="hover:text-sky">سياسة الخصوصية</a>
            <a href="/disclaimer/" className="hover:text-sky">إخلاء المسئولية</a>
            <a href={`tel:${SITE.phoneIntl}`} className="hover:text-sky" dir="ltr">{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="hover:text-sky">{SITE.email}</a>
          </div>
        </div>
        <p className="leading-relaxed">
          الموقع ده تابع لـ {SITE.brand}، {SITE.brandRole}، ومش الموقع الرسمي لشركة {DEVELOPER.name} ولا تابع لها.
          أسماء المشروعات وشعار المطوّر والعلامات التجارية ملك أصحابها ومستخدمة للتعريف بالمشروعات والمطوّر فقط. التعاقد بيتم مع الشركة المطوّرة مباشرة.
        </p>
        <p className="leading-relaxed">
          * كل الأسعار والمساحات وأنظمة السداد أسعار استرشادية وقابلة للتغيير من الشركة المطوّرة، والعروض بتخضع لشروطها وتوافر الوحدات وقت الحجز. الصور للتوضيح.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs">
          <p>© {new Date().getFullYear()} {SITE.brand}</p>
          {SITE.oneClickUrl ? (
            <a href={SITE.oneClickUrl} target="_blank" rel="nofollow noopener" className="text-white/45 hover:text-white/70">
              Designed &amp; Managed by One Click
            </a>
          ) : (
            <span className="text-white/45">Designed &amp; Managed by One Click</span>
          )}
        </div>
      </div>
    </footer>
  );
}
