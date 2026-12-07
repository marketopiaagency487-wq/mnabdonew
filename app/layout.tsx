import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/alexandria";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/latin-400.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "./globals.css";
import { SITE } from "@/lib/config";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#123a32",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `أسعار مشروعات مدينة مصر 2026 — كمبوند سراي وتاج سيتي وذا باترفلاي | ${SITE.brand}`,
  description:
    "أسعار وأنظمة سداد مشروعات مدينة مصر في القاهرة الجديدة ومدينة المستقبل: كمبوند سراي (Sarai New Cairo) من حوالي 9 مليون، تاج سيتي من حوالي 12.4 مليون، وفيلات ذا باترفلاي من حوالي 12.5 مليون. عرض لفترة محدودة: سنة تقسيط إضافية + خصم إضافي — تقسيط حتى 13 سنة سكني و16 سنة تجاري.",
  keywords: [
    "مشاريع مدينة مصر",
    "كمبوند سراي",
    "اسعار سراي",
    "اسعار شقق سراي",
    "سراي المستقبل سيتي",
    "Sarai New Cairo",
    "تاج سيتي",
    "Taj City",
    "ذا باترفلاي",
    "The Butterfly Mostakbal City",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "أسعار مشروعات مدينة مصر 2026 — سراي · تاج سيتي · ذا باترفلاي",
    description: "أسعار تبدأ من حوالي 9 مليون — سنة تقسيط إضافية + خصم إضافي لفترة محدودة.",
    type: "website",
    locale: "ar_EG",
    siteName: SITE.brand,
    images: ["/images/hero.webp"],
  },
};

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: SITE.brand,
  description: `${SITE.brandRole} — مشروعات مدينة مصر بالقاهرة الجديدة ومدينة المستقبل`,
  telephone: SITE.phoneIntl,
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  url: SITE.url,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-cream text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }} />
        {children}
        {SITE.awId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.awId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.awId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
