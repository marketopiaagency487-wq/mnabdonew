import Image from "next/image";
import {
  BadgePercent,
  Bike,
  Dumbbell,
  GraduationCap,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Trees,
  Waves,
} from "lucide-react";
import { AMENITIES, OFFER, PRICING, STEPS, type Project } from "@/lib/config";
import { LeadButton, LeadForm, LeadProvider } from "./lead";
import { CookieConsent, FloatingContact, Header } from "./chrome";
import { Calculator } from "./calculator";
import { CallLink, Eyebrow, Reveal, WaLink, WhatsAppIcon } from "./ui";
import { Bento, Brochure, DevBadge, Developer, FaqSection, FinalCta, Footer, OtherProjects } from "./sections";

const ICONS = { waves: Waves, trees: Trees, dumbbell: Dumbbell, bag: ShoppingBag, school: GraduationCap, health: Stethoscope, bike: Bike, shield: ShieldCheck } as const;

export function ProjectPage({ p }: { p: Project }) {
  const offers = OFFER.active ? OFFER.cards.filter((c) => c.unitKey.startsWith(p.key.split("-")[0])) : [];
  const maxYears = Math.max(...p.calc.years);
  const nav: [string, string][] = [
    ...(offers.length ? ([["#offer", "العرض"]] as [string, string][]) : []),
    ["#units", "الوحدات"],
    ["#payment", "السداد"],
    ["#location", "الموقع"],
    ["#gallery", "الصور"],
    ["#faq", "أسئلة شائعة"],
    ["/", "كل المشروعات"],
  ];
  const wa = `مرحباً، أريد أسعار ${p.name}`;

  return (
    <LeadProvider>
      <Header nav={nav} sub={p.name} />
      <main id="top">
        {/* ============ HERO ============ */}
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <Image src={p.img} alt={p.alt} fill priority sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-l from-navy/95 via-navy/80 to-navy/50" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-36">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-sm backdrop-blur">
                <MapPin className="size-4 text-sky" aria-hidden />
                {p.area}
              </p>
              {offers.length > 0 && (
                <a href="#offer" className="mt-4 flex w-fit items-center gap-2 rounded-lg bg-offer px-3.5 py-2 text-sm font-bold shadow-lg transition hover:bg-offer-2">
                  <BadgePercent className="size-4" aria-hidden />
                  {OFFER.title} {OFFER.highlight} — لفترة محدودة
                </a>
              )}
              <h1 className="mt-5 text-[34px] font-bold leading-[1.3] sm:text-5xl lg:text-6xl">
                {p.name}
                <span className="mt-2 block text-[24px] text-sky sm:text-4xl lg:text-[44px]">{p.tagline}</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-loose text-white/85">{p.intro.split(". ")[0]}.</p>

              <dl className="mt-7 grid max-w-xl grid-cols-3 divide-x divide-x-reverse divide-white/20 rounded-xl border border-white/20 bg-white/10 text-center backdrop-blur">
                <div className="px-2 py-4">
                  <dt className="text-xs text-white/70">{p.priceNote === "الفيلات تبدأ من" ? "الفيلات من" : "تبدأ من"}</dt>
                  <dd className="mt-1 font-display text-xl font-bold sm:text-2xl">
                    <span dir="ltr">{p.startM}</span> مليون
                  </dd>
                </div>
                <div className="px-2 py-4">
                  <dt className="text-xs text-white/70">مقدم من</dt>
                  <dd className="mt-1 font-display text-xl font-bold sm:text-2xl" dir="ltr">{PRICING.downFromPct}%</dd>
                </div>
                <div className="px-2 py-4">
                  <dt className="text-xs text-white/70">تقسيط حتى</dt>
                  <dd className="mt-1 font-display text-xl font-bold sm:text-2xl">{maxYears} سنة</dd>
                </div>
              </dl>

              <div className="mt-6 hidden items-center gap-3 lg:flex">
                <WaLink msg={wa} className="flex items-center gap-2 rounded-lg bg-wa px-5 py-3.5 font-bold text-white transition hover:brightness-110">
                  <WhatsAppIcon /> اسأل على واتساب
                </WaLink>
                <CallLink className="flex items-center gap-2 rounded-lg border border-white/50 px-5 py-3.5 font-bold" />
              </div>
              <DevBadge />
            </div>

            <div id="register" className="cut scroll-mt-24 rounded-2xl bg-cream p-5 text-ink shadow-2xl sm:p-7">
              <h2 className="text-2xl font-bold text-navy">أسعار {p.short} والوحدات المتاحة</h2>
              <p className="mb-5 mt-1.5 text-sm text-ink/65">سجّل في 20 ثانية وهنبعتلك قائمة الأسعار وتفاصيل العرض على واتساب.</p>
              <LeadForm source={`${p.id}-hero`} unit={p.key} idPrefix="h" />
            </div>
          </div>
        </section>

        {/* ============ OFFER ============ */}
        {offers.length > 0 && (
          <section id="offer" className="scroll-mt-20 bg-white py-16 lg:py-24">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <Reveal className="text-center">
                <span className="inline-block rounded-full bg-offer px-4 py-1.5 text-sm font-bold text-white">عرض لفترة محدودة على {p.short}</span>
                <h2 className="mt-4 text-3xl font-bold text-navy sm:text-5xl">
                  {OFFER.title} <span className="text-offer">{OFFER.highlight}</span>
                </h2>
              </Reveal>
              <div className={`mx-auto mt-10 grid gap-5 ${offers.length > 1 ? "md:grid-cols-2" : "max-w-md"}`}>
                {offers.map((c, i) => (
                  <Reveal key={c.latin} delay={i * 90}>
                    <article className="flex h-full flex-col rounded-2xl bg-cream p-6 ring-1 ring-ink/5">
                      <p className="font-latin text-sm font-semibold tracking-[0.25em] text-offer/70">{c.latin}</p>
                      <h3 className="mt-1 text-xl font-bold text-navy">{c.project}</h3>
                      <p className="mt-4 font-display text-6xl font-bold leading-none text-offer" dir="ltr">{c.value}</p>
                      <p className="mt-2 font-bold text-ink">{c.unit}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                        {c.phases.map((ph) => (
                          <span key={ph} className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-ink/70 ring-1 ring-ink/10">{ph}</span>
                        ))}
                      </div>
                      <div className="mt-auto pt-6">
                        <LeadButton
                          source={`${p.id}-offer-${c.unitKey}`}
                          unit={c.unitKey}
                          title={`تفاصيل عرض ${c.project}`}
                          sub="هنبعتلك تفاصيل العرض والوحدات المتاحة على واتساب."
                          cta="ابعتلي تفاصيل العرض"
                          className="w-full rounded-lg bg-offer px-4 py-3.5 font-bold text-white transition hover:bg-offer-2"
                        >
                          احجز العرض
                        </LeadButton>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
              <p className="mt-5 text-center text-xs text-ink/50">* العرض لفترة محدودة ويخضع لشروط الشركة المطوّرة وتوافر الوحدات وقت الحجز.</p>
            </div>
          </section>
        )}

        {/* ============ ABOUT ============ */}
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <Reveal>
            <Eyebrow>عن المشروع</Eyebrow>
            <h2 className="text-3xl font-bold leading-snug text-navy sm:text-4xl">{p.name}</h2>
            <p className="mt-5 text-lg leading-loose text-ink/75">{p.intro}</p>
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {p.facts.map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-white p-4 text-center ring-1 ring-ink/5">
                  <dd className="font-display text-xl font-bold text-navy">{v}</dd>
                  <dt className="mt-1 text-xs text-ink/60">{l}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-r-2 border-gold pr-3 text-sm leading-relaxed text-ink/65">{p.ideal}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative">
              <div className="cut-lg relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={p.img2} alt={p.alt2} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="absolute -bottom-5 right-5 rounded-xl bg-navy px-5 py-3 text-white shadow-xl">
                <p className="font-latin text-sm font-semibold tracking-[0.3em] text-sky">{p.latin}</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ============ UNITS ============ */}
        <section id="units" className="scroll-mt-20 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>الوحدات والأسعار</Eyebrow>
              <h2 className="text-3xl font-bold text-navy sm:text-4xl">وحدات للبيع في {p.short}</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {p.units.map((u, i) => (
                <Reveal key={u.name} delay={i * 90}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-cream ring-1 ring-ink/5">
                    <div className="relative aspect-[4/3]">
                      <Image src={u.img} alt={u.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                      <span className="absolute right-3 top-3 rounded-md bg-navy/85 px-2.5 py-1 font-latin text-xs font-semibold tracking-[0.2em] text-sky backdrop-blur">
                        {u.latin}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-xl font-bold text-navy">{u.name}</h3>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {u.chips.map((c) => (
                          <span key={c} className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-navy">{c}</span>
                        ))}
                      </div>
                      <div className="mt-4 rounded-xl bg-white p-4">
                        <p className="text-xs text-ink/55">السعر</p>
                        <p className="font-display text-lg font-bold text-navy">{u.price ?? "اطلب السعر الحالي"}</p>
                      </div>
                      <div className="mt-auto space-y-2 pt-5">
                        <LeadButton
                          source={`${p.id}-unit`}
                          unit={p.key}
                          title={`${u.name} — ${p.short}`}
                          sub="هنبعتلك المساحات المتاحة وقائمة الأسعار الحالية على واتساب."
                          className="w-full rounded-lg bg-green px-4 py-3.5 font-bold text-white transition hover:bg-leaf"
                        >
                          اعرف المساحات والمتاح
                        </LeadButton>
                        <div className="grid grid-cols-2 gap-2">
                          <WaLink msg={`مرحباً، أريد أسعار ${u.name} في ${p.name}`} className="flex items-center justify-center gap-1.5 rounded-lg bg-wa py-3 text-sm font-bold text-white">
                            <WhatsAppIcon className="size-4" /> واتساب
                          </WaLink>
                          <CallLink label={false} className="flex items-center justify-center gap-1.5 rounded-lg border border-navy/25 py-3 text-sm font-bold text-navy" />
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={100}>
              <ul className="mx-auto mt-10 max-w-3xl divide-y divide-ink/10 rounded-2xl bg-cream px-5 ring-1 ring-ink/5">
                {p.rows.map(([k, v]) => (
                  <li key={k} className="flex items-start justify-between gap-4 py-3.5 text-sm">
                    <span className="text-ink/60">{k}</span>
                    <span className="text-left font-bold text-navy">{v}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ============ PAYMENT ============ */}
        <section id="payment" className="scroll-mt-20 bg-navy py-16 text-white lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <Eyebrow light>نظام السداد</Eyebrow>
              <h2 className="text-3xl font-bold leading-snug sm:text-4xl">
                مقدم من {PRICING.downFromPct}% وتقسيط لحد {maxYears} سنة
              </h2>
              <p className="mt-4 text-white/75">احسب قسطك التقريبي في {p.short} واطلب خطة السداد الفعلية للوحدة اللي تناسبك.</p>
              <ol className="mt-8 space-y-5">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-sky/50 font-display text-lg font-bold text-sky">{i + 1}</span>
                    <div>
                      <h3 className="font-bold">{t}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-white/70">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={120}>
              <Calculator only={p.id} />
            </Reveal>
          </div>
        </section>

        {/* ============ AMENITIES ============ */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>الخدمات</Eyebrow>
              <h2 className="text-3xl font-bold text-navy sm:text-4xl">الخدمات والمرافق في {p.short}</h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {AMENITIES.map(([icon, t]) => {
                const Icon = ICONS[icon as keyof typeof ICONS];
                return (
                  <div key={t} className="flex items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-ink/5">
                    <Icon className="size-6 shrink-0 text-blue" aria-hidden />
                    <span className="text-sm font-semibold text-navy">{t}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============ MID CTA ============ */}
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <Image src={p.gallery[1][0]} alt={p.gallery[1][1]} fill sizes="100vw" className="-z-10 object-cover opacity-25" />
          <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-16 text-center sm:px-6 lg:py-20">
            <h2 className="text-3xl font-bold leading-snug sm:text-4xl">
              {offers.length ? (
                <>
                  {OFFER.title} <span className="text-sky">{OFFER.highlight}</span>
                </>
              ) : (
                <>اعرف المتاح في {p.short} النهارده</>
              )}
            </h2>
            <p className="mt-3 max-w-xl text-white/80">سيب رقمك وهنبعتلك الوحدات المتاحة في {p.short} بالأسعار الحالية.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <LeadButton source={`${p.id}-mid`} unit={p.key} className="rounded-lg bg-green px-7 py-4 font-bold text-white transition hover:bg-leaf">
                ابعتلي الوحدات المتاحة
              </LeadButton>
              <WaLink msg={wa} className="flex items-center gap-2 rounded-lg bg-wa px-6 py-4 font-bold text-white">
                <WhatsAppIcon /> واتساب
              </WaLink>
            </div>
          </div>
        </section>

        {/* ============ LOCATION ============ */}
        <section id="location" className="scroll-mt-20 bg-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <Eyebrow>الموقع</Eyebrow>
              <h2 className="text-3xl font-bold leading-snug text-navy sm:text-4xl">موقع {p.short} — {p.area}</h2>
              <dl className="mt-6 grid grid-cols-2 gap-3">
                {p.distances.map(([v, l]) => (
                  <div key={l} className="rounded-xl bg-cream p-4">
                    <dd className="font-display text-xl font-bold text-navy">{v}</dd>
                    <dt className="mt-0.5 text-xs text-ink/60">{l}</dt>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.nearby.map((n) => (
                  <span key={n} className="rounded-full bg-tint px-3 py-1.5 text-sm font-semibold text-navy">{n}</span>
                ))}
              </div>
              <LeadButton
                source={`${p.id}-location`}
                unit={p.key}
                title={`لوكيشن ${p.short} على واتساب`}
                sub="هنبعتلك اللوكيشن ونرتب معاك ميعاد معاينة."
                cta="ابعتلي اللوكيشن"
                className="mt-7 rounded-lg bg-green px-6 py-4 font-bold text-white transition hover:bg-leaf"
              >
                احجز معاينة للموقع
              </LeadButton>
            </Reveal>
            <Reveal delay={120}>
              <div className="cut-lg overflow-hidden rounded-2xl bg-tint">
                <iframe
                  title={`موقع ${p.name} على الخريطة`}
                  src={`https://www.google.com/maps?q=${p.mapQ}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full border-0"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <Brochure img={p.gallery[p.gallery.length - 1][0]} name={p.short} unit={p.key} />
        <Bento items={p.gallery} title={`صور ${p.name}`} />
        <Developer />
        <FaqSection idx={p.faq} title={`أسئلة شائعة عن ${p.short}`} />
        <OtherProjects except={p.id} />
        <FinalCta
          img={p.img}
          name={p.short}
          unit={p.key}
          line={`${p.priceNote === "الفيلات تبدأ من" ? "الفيلات من" : "من"} ${p.startM} مليون • مقدم من ${PRICING.downFromPct}% • تقسيط لحد ${maxYears} سنة`}
        />
      </main>
      <Footer />
      <FloatingContact />
      <CookieConsent />
    </LeadProvider>
  );
}
