/* لوجو نصي بشكل مدينة مصر: الاسم العربي + MNHD DEVELOPMENTS بالذهبي */
export function Wordmark({ dark = false, size = "md" }: { dark?: boolean; size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className="inline-flex flex-col items-start leading-none">
      <span
        className={`whitespace-nowrap font-display font-bold ${big ? "text-4xl sm:text-5xl" : "text-[22px] sm:text-[26px]"} ${
          dark ? "text-navy" : "text-white"
        }`}
      >
        مدينة مصر
      </span>
      <span
        dir="ltr"
        className={`mt-1.5 whitespace-nowrap font-sans font-bold uppercase text-gold ${
          big ? "text-sm tracking-[0.25em] sm:text-base" : "text-[10px] tracking-[0.22em] sm:text-[11px]"
        }`}
      >
        MNHD Developments
      </span>
    </span>
  );
}
