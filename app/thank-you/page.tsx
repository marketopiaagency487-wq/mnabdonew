import { SITE, waLink } from "@/lib/config";
import { FireConversion } from "@/components/fire-conversion";

export const metadata = { title: "تم استلام طلبك", robots: { index: false, follow: false } };

export default function ThankYou() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy px-4 text-center text-white">
      <FireConversion />
      <div className="cut max-w-md rounded-2xl bg-cream p-8 text-ink shadow-2xl">
        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-green text-3xl text-white">✓</div>
        <h1 className="text-2xl font-bold text-navy">تم استلام طلبك</h1>
        <p className="mt-3 leading-relaxed text-ink/70">مستشار من {SITE.brand} هيتواصل معاك قريب بقائمة الأسعار وتفاصيل العرض.</p>
        <a href={waLink()} className="mt-6 block rounded-lg bg-wa py-3.5 font-bold text-white">كلمنا واتساب دلوقتي</a>
        <a href="/" className="mt-4 inline-block text-sm text-blue underline">الرجوع للصفحة الرئيسية</a>
      </div>
    </main>
  );
}
