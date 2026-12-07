"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/config";
import { LeadButton } from "./lead";

const DOWNS = [2.5, 5, 10];
const fmt = (n: number) => `${Math.round(n).toLocaleString("en-US")} ج.م`;

export function Calculator({ only }: { only?: string }) {
  const [idx, setIdx] = useState(() => Math.max(0, PROJECTS.findIndex((x) => x.id === only)));
  const p = PROJECTS[idx];
  const [prices, setPrices] = useState(() => PROJECTS.map((x) => x.calc.min));
  const [years, setYears] = useState(() => PROJECTS.map((x) => x.calc.years[x.calc.years.length - 1]));
  const [down, setDown] = useState(2.5);

  const price = prices[idx] * 1_000_000;
  const y = years[idx];
  const downAmt = (price * down) / 100;
  const rest = price - downAmt;

  return (
    <div className="cut overflow-hidden rounded-2xl bg-white text-ink shadow-2xl">
      {!only && (
      <div className="flex gap-1 bg-tint p-1.5">
        {PROJECTS.map((x, i) => (
          <button
            key={x.id}
            onClick={() => setIdx(i)}
            className={`flex-1 rounded-lg px-2 py-2.5 text-sm font-bold transition ${
              i === idx ? "bg-navy text-white shadow" : "text-navy hover:bg-white/70"
            }`}
          >
            {x.short}
          </button>
        ))}
      </div>
      )}
      {only && (
        <div className="bg-tint px-5 py-3.5 font-display font-bold text-navy sm:px-7">حاسبة أقساط {p.short}</div>
      )}
      <div className="p-5 sm:p-7">
        <label htmlFor="calc-price" className="flex items-baseline justify-between gap-2 text-sm text-ink/70">
          <span>سعر الوحدة (استرشادي)</span>
          <span className="font-display text-xl font-bold text-navy">
            <span dir="ltr">{prices[idx].toFixed(1)}</span> مليون
          </span>
        </label>
        <input
          id="calc-price"
          type="range"
          dir="ltr"
          min={p.calc.min}
          max={p.calc.max}
          step={0.1}
          value={prices[idx]}
          onChange={(e) => setPrices(prices.map((v, i) => (i === idx ? Number(e.target.value) : v)))}
          className="mt-3 w-full"
        />
        <div className="mt-1 flex justify-between text-xs text-ink/50" dir="ltr">
          <span>{p.calc.min}M</span>
          <span>{p.calc.max}M</span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold text-ink/60">المقدم</p>
            <div className="flex gap-1.5">
              {DOWNS.map((d) => (
                <button
                  key={d}
                  onClick={() => setDown(d)}
                  className={`flex-1 rounded-md py-2 text-sm font-bold ${d === down ? "bg-green text-white" : "bg-cream text-navy"}`}
                  dir="ltr"
                >
                  {d}%
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="calc-years" className="mb-2 block text-xs font-semibold text-ink/60">مدة التقسيط</label>
            <select
              id="calc-years"
              value={y}
              onChange={(e) => setYears(years.map((v, i) => (i === idx ? Number(e.target.value) : v)))}
              className="w-full rounded-md bg-cream px-2 py-2 text-sm font-bold text-navy"
            >
              {p.calc.years.map((n) => (
                <option key={n} value={n}>
                  {n} سنة
                </option>
              ))}
            </select>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-green p-4 text-white">
            <dt className="text-xs opacity-80">المقدم {down}%</dt>
            <dd className="mt-1 font-display text-lg font-bold sm:text-xl" dir="ltr">{fmt(downAmt)}</dd>
          </div>
          <div className="rounded-xl bg-cream p-4">
            <dt className="text-xs text-ink/60">قسط شهري تقريبي</dt>
            <dd className="mt-1 font-display text-lg font-bold text-navy sm:text-xl" dir="ltr">{fmt(rest / (y * 12))}</dd>
          </div>
          <div className="rounded-xl bg-cream p-4">
            <dt className="text-xs text-ink/60">أو ربع سنوي تقريبي</dt>
            <dd className="mt-1 font-display text-base font-bold text-navy sm:text-lg" dir="ltr">{fmt(rest / (y * 4))}</dd>
          </div>
          <div className="rounded-xl bg-cream p-4">
            <dt className="text-xs text-ink/60">مدة التقسيط</dt>
            <dd className="mt-1 font-display text-base font-bold text-navy sm:text-lg">{y} سنة</dd>
          </div>
        </dl>

        <LeadButton
          source={`calculator-${p.id}`}
          unit={p.key}
          title={`خطة سداد ${p.short} بالتفصيل`}
          sub="الأرقام دي تقريبية. سيب رقمك وهنبعتلك خطة السداد الفعلية والوحدات المتاحة على واتساب."
          cta="ابعتلي خطة السداد"
          className="mt-5 w-full rounded-lg bg-green px-5 py-4 text-base font-bold text-white transition hover:bg-leaf"
        >
          ابعتلي خطة السداد دي بالتفصيل
        </LeadButton>
        <p className="mt-3 text-center text-xs leading-relaxed text-ink/50">
          حساب استرشادي بأقساط متساوية — الخطة النهائية بتتحدد من الشركة المطوّرة عند التعاقد.
        </p>
      </div>
    </div>
  );
}
