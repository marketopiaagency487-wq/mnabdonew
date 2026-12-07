import type { ReactNode } from "react";
import { SITE } from "@/lib/config";

export function LegalShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-cream text-ink/80">
      <header className="bg-navy text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-5">
          <a href="/" className="font-latin text-xl font-semibold tracking-[0.14em]">{SITE.brand.toUpperCase()}</a>
          <a href="/" className="text-sm text-white/75 hover:text-white">الرئيسية ←</a>
        </div>
      </header>
      <article className="mx-auto max-w-3xl space-y-5 px-4 py-14 leading-loose">
        <h1 className="text-3xl font-bold text-navy">{title}</h1>
        {children}
        <p className="pt-4 text-sm text-ink/60">
          {SITE.brand} — {SITE.brandRole} · {SITE.address} · <span dir="ltr">{SITE.phone}</span> · {SITE.email}
        </p>
      </article>
    </main>
  );
}
