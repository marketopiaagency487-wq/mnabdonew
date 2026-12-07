import Image from "next/image";
import {
  BadgePercent,
  Bike,
  ChevronDown,
  Download,
  Dumbbell,
  GraduationCap,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Trees,
  Waves,
} from "lucide-react";
import {
  AMENITIES,
  COMPARE,
  DEV_TIMELINE,
  DISTANCES,
  FAQ,
  GALLERY,
  LIFESTYLE,
  NEARBY,
  OFFER,
  PRICING,
  PROJECTS,
  SITE,
  STEPS,
} from "@/lib/config";
import { LeadButton, LeadForm, LeadProvider } from "@/components/lead";
import { CookieConsent, FloatingContact, Header } from "@/components/chrome";
import { Calculator } from "@/components/calculator";
import { CallLink, Eyebrow, Reveal, WaLink, WhatsAppIcon } from "@/components/ui";

const ICONS = {
  waves: Waves,
  trees: Trees,
  dumbbell: Dumbbell,
  bag: ShoppingBag,
  school: GraduationCap,
  health: Stethoscope,
  bike: Bike,
  shield: ShieldCheck,
} as const;

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  return (
    <LeadProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />

      <main id="top">
        {/* ============ HERO ============ */}
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <Image src="/images/hero.webp" alt="مشروعات مدينة مصر في القاهرة الجديدة — تاج سيتي" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-l from-navy/95 via-navy/80 to-navy/55" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-36">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-sm backdrop-blur">
                <MapPin className="size-4 text-sky" aria-hidden />
                القاهرة الجديدة · مدينة المستقبل
              </p>
              {OFFER.active && (
                <a href="#offer" className="mt-4 flex w-fit items-center gap-2 rounded-lg bg-offer px-3.5 py-2 text-sm font-bold shadow-lg transition hover:bg-offer-2">
                  <BadgePercent className="size-4" aria-hidden />
                  {OFFER.title} {OFFER.highlight} — لفترة محدودة
                </a>
              )}
              <h1 className="mt-5 text-[34px] font-bold leading-[1.3] sm:text-5xl lg:text-6xl">
                مشروعات مدينة مصر
                <span className="mt-2 block text-[24px] text-sky sm:text-4xl lg:text-[44px]">سراي · تاج سيتي · ذا باترفلاي</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-loose text-white/85">
                أسعار وأنظمة سداد كمبوند سراي وتاج سيتي وذا باترفلاي — من شركة بدأت سنة 1959 ومقيّدة في البورصة المصرية.
                تقسيط لحد {PRICING.maxYearsResidential} سنة للسكني و{PRICING.maxYearsCommercial} سنة للتجاري.
              </p>

              <dl className="mt-7 grid max-w-xl grid-cols-3 divide-x divide-x-reverse divide-white/20 rounded-xl border border-white/20 bg-white/10 text-center backdrop-blur">
                <div className="px-2 py-4">
                  <dt className="text-xs text-white/70">تبدأ من</dt>
                  <dd className="mt-1 font-display text-xl font-bold sm:text-2xl">
                    <span dir="ltr">{PRICING.startFromM}</span> مليون
                  </dd>
                </div>
                <div className="px-2 py-4">
                  <dt className="text-xs text-white/70">مقدم من</dt>
                  <dd className="mt-1 font-display text-xl font-bold sm:text-2xl" dir="ltr">{PRICING.downFromPct}%</dd>
                </div>
                <div className="px-2 py-4">
                  <dt className="text-xs text-white/70">تقسيط حتى</dt>
                  <dd className="mt-1 font-display text-xl font-bold sm:text-2xl">{PRICING.maxYearsResidential} سنة</dd>
                </div>
              </dl>

              <div className="mt-6 hidden items-center gap-3 lg:flex">
                <WaLink className="flex items-center gap-2 rounded-lg bg-wa px-5 py-3.5 font-bold text-white transition hover:brightness-110">
                  <WhatsAppIcon /> اسأل على واتساب
                </WaLink>
                <CallLink className="flex items-center gap-2 rounded-lg border border-white/50 px-5 py-3.5 font-bold" />
              </div>
            </div>

            <div id="register" className="cut scroll-mt-24 rounded-2xl bg-cream p-5 text-ink shadow-2xl sm:p-7">
              <h2 className="text-2xl font-bold text-navy">اعرف الأسعار والوحدات المتاحة</h2>
              <p className="mb-5 mt-1.5 text-sm text-ink/65">سجّل في 20 ثانية وهنبعتلك قائمة الأسعار وتفاصيل العرض على واتساب.</p>
              <LeadForm source="hero" idPrefix="h" />
            </div>
          </div>
        </section>

        {/* ============ OFFER ============ */}
        {OFFER.active && (
          <section id="offer" className="scroll-mt-20 bg-white py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <Reveal className="text-center">
                <span className="inline-block rounded-full bg-offer px-4 py-1.5 text-sm font-bold text-white">عرض لفترة محدودة</span>
                <h2 className="mt-4 text-3xl font-bold text-navy sm:text-5xl">
                  {OFFER.title} <span className="text-offer">{OFFER.highlight}</span>
                </h2>
                <p className="mt-3 text-ink/65">{OFFER.sub}</p>
              </Reveal>
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {OFFER.cards.map((c, i) => (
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
                        source={`offer-${c.unitKey}`}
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
              <p className="mt-5 text-center text-xs text-ink/50">
                * العرض لفترة محدودة ويخضع لشروط الشركة المطوّرة وتوافر الوحدات وقت الحجز.
              </p>
            </div>
          </section>
        )}

        {/* ============ ABOUT ============ */}
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <Reveal>
            <Eyebrow>عن المشروعات</Eyebrow>
            <h2 className="text-3xl font-bold leading-snug text-navy sm:text-4xl">تلات مجتمعات من مدينة مصر في شرق القاهرة</h2>
            <p className="mt-5 text-lg leading-loose text-ink/75">
              مدينة مصر للإسكان والتعمير (مدينة نصر سابقًا) هي الشركة اللي طوّرت مدينة نصر من 1959. النهارده عندها في القاهرة الجديدة
              ومدينة المستقبل تلات مشروعات مختلفين: كمبوند سراي بالبحيرة واللاجون، تاج سيتي جنب المطار وفيه مراحل مُسلَّمة، وذا باترفلاي
              أحدث مشروعاتها في مدينة المستقبل.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {[
                ["1959", "سنة التأسيس"],
                ["EGX", "مقيّدة في البورصة"],
                ["3", "مشروعات في الصفحة"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-white p-4 text-center ring-1 ring-ink/5">
                  <dd className="font-display text-2xl font-bold text-navy sm:text-3xl">{v}</dd>
                  <dt className="mt-1 text-xs text-ink/60 sm:text-sm">{l}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative">
              <div className="cut-lg relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src="/images/gallery-5.webp" alt="فيلات للبيع في كمبوند سراي القاهرة الجديدة" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="absolute -bottom-5 right-5 rounded-xl bg-navy px-5 py-3 text-white shadow-xl">
                <p className="font-latin text-sm font-semibold tracking-[0.3em] text-sky">MADINET MASR · EST. 1959</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ============ PROJECT CARDS ============ */}
        <section id="projects" className="scroll-mt-20 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>المشروعات والأسعار</Eyebrow>
              <h2 className="text-3xl font-bold text-navy sm:text-4xl">اختار المشروع اللي يناسبك</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.id} delay={i * 90}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-cream ring-1 ring-ink/5">
                    <div className="relative aspect-[4/3]">
                      <Image src={p.img} alt={p.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                      <span className="absolute right-3 top-3 rounded-md bg-navy/85 px-2.5 py-1 font-latin text-xs font-semibold tracking-[0.2em] text-sky backdrop-blur">
                        {p.latin}
                      </span>
                      <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy">{p.badge}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold text-blue">{p.area}</p>
                      <h3 className="mt-1 text-xl font-bold text-navy">{p.name}</h3>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.chips.map((c) => (
                          <span key={c} className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-navy">{c}</span>
                        ))}
                      </div>
                      <div className="mt-4 rounded-xl bg-white p-4">
                        <p className="text-xs text-ink/55">{p.priceNote === "الفيلات تبدأ من" ? p.priceNote : "تبدأ من حوالي"}</p>
                        <p className="font-display text-2xl font-bold text-navy">
                          <span dir="ltr">{p.startM}</span> مليون ج.م
                        </p>
                        {p.offer && <p className="mt-1 text-xs font-bold text-offer">{p.offer}</p>}
                      </div>
                      <div className="mt-auto space-y-2 pt-5">
                        <LeadButton
                          source={`card-${p.id}`}
                          unit={p.key}
                          title={`أسعار ${p.name}`}
                          sub="هنبعتلك المساحات المتاحة وقائمة الأسعار الحالية على واتساب."
                          className="w-full rounded-lg bg-green px-4 py-3.5 font-bold text-white transition hover:bg-leaf"
                        >
                          اعرف المساحات والمتاح
                        </LeadButton>
                        <div className="grid grid-cols-2 gap-2">
                          <WaLink
                            msg={`مرحباً، أريد أسعار ${p.name}`}
                            className="flex items-center justify-center gap-1.5 rounded-lg bg-wa py-3 text-sm font-bold text-white"
                          >
                            <WhatsAppIcon className="size-4" /> واتساب
                          </WaLink>
                          <CallLink label={false} className="flex items-center justify-center gap-1.5 rounded-lg border border-navy/25 py-3 text-sm font-bold text-navy" />
                        </div>
                      </div>
                      <a href={`#${p.id}`} className="mt-3 text-center text-sm font-semibold text-blue hover:underline">
                        تفاصيل {p.short} ↓
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============ PROJECT DETAILS ============ */}
        {PROJECTS.map((p, i) => (
          <section key={p.id} id={p.id} className={`scroll-mt-20 py-16 lg:py-24 ${i % 2 ? "bg-white" : "bg-cream"}`}>
            <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-start">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <Eyebrow>{p.area}</Eyebrow>
                <h2 className="text-3xl font-bold leading-snug text-navy sm:text-4xl">{p.name}</h2>
                <p className="mt-1 font-latin text-lg font-semibold tracking-[0.2em] text-ink/40">{p.latin}</p>
                <p className="mt-5 leading-loose text-ink/75">{p.intro}</p>
                <dl className="mt-6 grid grid-cols-2 gap-3">
                  {p.facts.map(([v, l]) => (
                    <div key={l} className="rounded-xl bg-white p-4 ring-1 ring-ink/5">
                      <dd className="font-display text-xl font-bold text-navy">{v}</dd>
                      <dt className="mt-0.5 text-xs text-ink/60">{l}</dt>
                    </div>
                  ))}
                </dl>
                <ul className="mt-6 divide-y divide-ink/10 rounded-xl bg-white px-5 ring-1 ring-ink/5">
                  {p.rows.map(([k, v]) => (
                    <li key={k} className="flex items-start justify-between gap-4 py-3 text-sm">
                      <span className="text-ink/60">{k}</span>
                      <span className="text-left font-bold text-navy">{v}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-r-2 border-gold pr-3 text-sm leading-relaxed text-ink/65">{p.ideal}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <LeadButton
                    source={`detail-${p.id}`}
                    unit={p.key}
                    title={`أسعار ${p.name}`}
                    className="rounded-lg bg-green px-6 py-3.5 font-bold text-white transition hover:bg-leaf"
                  >
                    اطلب أسعار {p.short}
                  </LeadButton>
                  <WaLink msg={`مرحباً، أريد أسعار ${p.name}`} className="flex items-center gap-2 rounded-lg bg-wa px-5 py-3.5 font-bold text-white">
                    <WhatsAppIcon /> واتساب
                  </WaLink>
                </div>
              </Reveal>
              <Reveal delay={120} className={i % 2 ? "lg:order-1" : ""}>
                <div className="grid gap-3">
                  <div className="cut-lg relative aspect-[16/10] overflow-hidden rounded-2xl">
                    <Image src={p.img} alt={p.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="relative aspect-[16/8] overflow-hidden rounded-2xl">
                    <Image src={p.img2} alt={p.alt2} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    {p.offer && (
                      <a href="#offer" className="absolute inset-x-3 bottom-3 rounded-lg bg-offer/95 px-4 py-2.5 text-sm font-bold text-white">
                        {p.offer}
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        ))}

        {/* ============ COMPARE ============ */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>مقارنة سريعة</Eyebrow>
              <h2 className="text-3xl font-bold text-navy sm:text-4xl">سراي ولا تاج سيتي ولا ذا باترفلاي؟</h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-ink/10">
                <table className="w-full min-w-[640px] text-sm">
                  <thead>
                    <tr className="bg-navy text-white">
                      <th className="p-4 text-right font-semibold"> </th>
                      {PROJECTS.map((p) => (
                        <th key={p.id} className="p-4 text-right font-bold">{p.short}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE.map((r, i) => (
                      <tr key={r[0]} className={i % 2 ? "bg-cream" : "bg-white"}>
                        <th className="p-4 text-right font-semibold text-ink/60">{r[0]}</th>
                        <td className="p-4 font-semibold text-navy">{r[1]}</td>
                        <td className="p-4 font-semibold text-navy">{r[2]}</td>
                        <td className="p-4 font-semibold text-navy">{r[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ PAYMENT ============ */}
        <section id="payment" className="scroll-mt-20 bg-navy py-16 text-white lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <Eyebrow light>أنظمة السداد</Eyebrow>
              <h2 className="text-3xl font-bold leading-snug sm:text-4xl">
                مقدم من {PRICING.downFromPct}% وتقسيط لحد {PRICING.maxYearsResidential} سنة
              </h2>
              <p className="mt-4 text-white/75">
                و{PRICING.maxYearsCommercial} سنة للتجاري في سراي حسب العرض الحالي، وخصومات للكاش. احسب قسطك التقريبي واطلب الخطة الفعلية.
              </p>
              <ol className="mt-8 space-y-5">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-sky/50 font-display text-lg font-bold text-sky">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-bold">{t}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-white/70">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={120}>
              <Calculator />
            </Reveal>
          </div>
        </section>

        {/* ============ LIFESTYLE ============ */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>أسلوب الحياة</Eyebrow>
              <h2 className="text-3xl font-bold text-navy sm:text-4xl">مساحات خضراء وبحيرات وخدمات متكاملة</h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
              {LIFESTYLE.map((l, i) => (
                <Reveal key={l.t} delay={i * 70}>
                  <figure className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image src={l.img} alt={l.t} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 hover:scale-105" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-14 text-white">
                      <p className="font-bold">{l.t}</p>
                      <p className="mt-0.5 text-xs text-white/75">{l.d}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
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
          <Image src="/images/gallery-6.webp" alt="فيلا S Villa في كمبوند سراي" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
          <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-16 text-center sm:px-6 lg:py-20">
            <h2 className="text-3xl font-bold leading-snug sm:text-4xl">
              {OFFER.active ? <>{OFFER.title} <span className="text-sky">{OFFER.highlight}</span></> : "اعرف الوحدات المتاحة النهارده"}
            </h2>
            <p className="mt-3 max-w-xl text-white/80">العرض لفترة محدودة — سيب رقمك وهنبعتلك الوحدات المتاحة في سراي وتاج سيتي وذا باترفلاي بالأسعار الحالية.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <LeadButton source="mid-cta" className="rounded-lg bg-green px-7 py-4 font-bold text-white transition hover:bg-leaf">
                ابعتلي الوحدات المتاحة
              </LeadButton>
              <WaLink className="flex items-center gap-2 rounded-lg bg-wa px-6 py-4 font-bold text-white">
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
              <h2 className="text-3xl font-bold leading-snug text-navy sm:text-4xl">على طريق السويس ومحور الأمل</h2>
              <p className="mt-4 leading-loose text-ink/75">
                تاج سيتي أمام مطار القاهرة على الدائري وطريق السويس، وسراي جنب مدينتي على محور الأمل، وذا باترفلاي جنب سراي في مدينة المستقبل.
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-3">
                {DISTANCES.map(([v, l]) => (
                  <div key={l} className="rounded-xl bg-cream p-4">
                    <dd className="font-display text-xl font-bold text-navy">{v}</dd>
                    <dt className="mt-0.5 text-xs text-ink/60">{l}</dt>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {NEARBY.map((n) => (
                  <span key={n} className="rounded-full bg-tint px-3 py-1.5 text-sm font-semibold text-navy">{n}</span>
                ))}
              </div>
              <LeadButton
                source="location"
                title="لوكيشن المشروعات على واتساب"
                sub="هنبعتلك لوكيشن سراي وتاج سيتي وذا باترفلاي ومواعيد المعاينة."
                cta="ابعتلي اللوكيشن"
                className="mt-7 rounded-lg bg-green px-6 py-4 font-bold text-white transition hover:bg-leaf"
              >
                احجز معاينة للموقع
              </LeadButton>
            </Reveal>
            <Reveal delay={120}>
              <div className="cut-lg overflow-hidden rounded-2xl bg-tint">
                <iframe
                  title="موقع كمبوند سراي وتاج سيتي على الخريطة"
                  src="https://www.google.com/maps?q=Sarai+New+Cairo+Madinet+Masr&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full border-0"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ BROCHURE ============ */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-3xl bg-navy">
              <Image src="/images/gallery-7.webp" alt="بروشور مشروعات مدينة مصر" fill sizes="100vw" className="-z-20 object-cover blur-[2px]" />
              <div className="absolute inset-0 -z-10 bg-navy/75" />
              <div className="flex min-h-[360px] flex-col items-center justify-center px-5 py-14 text-center text-white">
                <p className="font-latin text-sm font-semibold tracking-[0.3em] text-sky">BROCHURE · PRICE LIST</p>
                <h2 className="mt-2 text-3xl font-bold sm:text-4xl">البروشور وقوائم الأسعار</h2>
                <p className="mt-3 max-w-lg text-white/80">استلم بروشور سراي وتاج سيتي وذا باترفلاي وقائمة الأسعار الحالية على واتساب.</p>
                <LeadButton
                  source="brochure"
                  title="استلم البروشور وقائمة الأسعار"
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

        {/* ============ GALLERY ============ */}
        <section id="gallery" className="scroll-mt-20 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>معرض الصور</Eyebrow>
              <h2 className="text-3xl font-bold text-navy sm:text-4xl">صور كمبوند سراي وتاج سيتي وذا باترفلاي</h2>
            </Reveal>
            <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] lg:grid-cols-4">
              {GALLERY.map(([src, alt], i) => (
                <figure
                  key={src}
                  className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 5 ? "col-span-2 lg:col-span-4" : ""}`}
                >
                  <Image src={src} alt={alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-105" />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ============ DEVELOPER ============ */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>المطوّر</Eyebrow>
              <h2 className="text-3xl font-bold text-navy sm:text-4xl">مدينة مصر للإسكان والتعمير</h2>
              <p className="mt-4 max-w-3xl leading-loose text-ink/75">
                تأسست سنة 1959 لتطوير مدينة نصر، ومقيّدة في البورصة المصرية من 1996. من مشروعاتها: تاج سيتي وسراي وذا باترفلاي.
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
        </section>

        {/* ============ FAQ ============ */}
        <section id="faq" className="scroll-mt-20 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <Eyebrow>أسئلة شائعة</Eyebrow>
              <h2 className="text-3xl font-bold text-navy sm:text-4xl">كل اللي محتاج تعرفه عن مشروعات مدينة مصر</h2>
            </Reveal>
            <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {FAQ.map((f, i) => (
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

        {/* ============ FINAL CTA ============ */}
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <Image src="/images/sarai.webp" alt="كمبوند سراي القاهرة الجديدة" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
            <div>
              <Eyebrow light>ابدأ دلوقتي</Eyebrow>
              <h2 className="text-3xl font-bold leading-snug sm:text-5xl">احجز وحدتك في مشروعات مدينة مصر</h2>
              <p className="mt-4 text-lg text-white/80">
                من <span dir="ltr">{PRICING.startFromM}</span> مليون • مقدم من {PRICING.downFromPct}% • تقسيط لحد {PRICING.maxYearsResidential} سنة
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <WaLink className="flex items-center gap-2 rounded-lg bg-wa px-5 py-3.5 font-bold text-white">
                  <WhatsAppIcon /> واتساب
                </WaLink>
                <CallLink className="flex items-center gap-2 rounded-lg border border-white/50 px-5 py-3.5 font-bold" />
              </div>
            </div>
            <div className="cut rounded-2xl bg-cream p-5 text-ink shadow-2xl sm:p-7">
              <h3 className="text-2xl font-bold text-navy">سجّل وهنتواصل معاك</h3>
              <p className="mb-5 mt-1.5 text-sm text-ink/65">مستشار متخصص في مشروعات مدينة مصر هيرد على كل أسئلتك.</p>
              <LeadForm source="final" idPrefix="f" />
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="bg-ink text-sm text-white/60">
        <div className="mx-auto max-w-7xl space-y-5 px-4 py-10 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-latin text-2xl font-semibold tracking-[0.14em] text-white">{SITE.brand.toUpperCase()}</p>
              <p className="mt-1 text-white/60">{SITE.brandRole} — {SITE.address}</p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a href="/about/" className="hover:text-sky">من نحن</a>
              <a href="/privacy/" className="hover:text-sky">سياسة الخصوصية</a>
              <a href="/disclaimer/" className="hover:text-sky">إخلاء المسئولية</a>
              <a href={`tel:${SITE.phoneIntl}`} className="hover:text-sky" dir="ltr">{SITE.phone}</a>
              <a href={`mailto:${SITE.email}`} className="hover:text-sky">{SITE.email}</a>
            </div>
          </div>
          <p className="leading-relaxed">
            الصفحة دي تابعة لـ {SITE.brand}، {SITE.brandRole}، ومش الموقع الرسمي لشركة مدينة مصر للإسكان والتعمير ولا تابعة لها.
            أسماء المشروعات والعلامات التجارية ملك أصحابها ومذكورة للتعريف بالمشروعات فقط. التعاقد بيتم مع الشركة المطوّرة مباشرة.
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

      <FloatingContact />
      <CookieConsent />
    </LeadProvider>
  );
}
