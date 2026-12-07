import { LegalShell } from "@/components/legal-shell";
import { SITE } from "@/lib/config";

export const metadata = { title: `سياسة الخصوصية | ${SITE.brand}` };

export default function Privacy() {
  return (
    <LegalShell title="سياسة الخصوصية">
      <p>
        {SITE.brand} ملتزم بحماية خصوصية زوار الصفحة. لما بتسجّل بياناتك (الاسم ورقم الموبايل والمشروع اللي يهمك) بنستخدمها بس للتواصل معاك
        بخصوص طلبك وإرسال تفاصيل المشروع.
      </p>
      <h2 className="text-xl font-bold text-navy">البيانات اللي بنجمعها</h2>
      <p>
        الاسم، رقم الموبايل، المشروع محل الاهتمام، ومصدر الزيارة (زي الإعلان اللي وصلك للصفحة). وبنستخدم ملفات تعريف الارتباط (Cookies)
        وأدوات قياس زي Google Ads لقياس أداء الإعلانات.
      </p>
      <h2 className="text-xl font-bold text-navy">مشاركة البيانات</h2>
      <p>مش بنبيع بياناتك ولا بنشاركها مع أي طرف لأغراض تسويقية. ممكن نشارك بيانات التواصل مع الشركة المطوّرة لإتمام حجزك بس.</p>
      <h2 className="text-xl font-bold text-navy">حقوقك</h2>
      <p>
        تقدر تطلب حذف بياناتك أو وقف التواصل في أي وقت على <span dir="ltr">{SITE.phone}</span> أو {SITE.email}.
      </p>
    </LegalShell>
  );
}
