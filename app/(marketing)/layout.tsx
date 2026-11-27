import Script from "next/script";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ProjectWizardButton } from "@/components/layout/ProjectWizardButton";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { GTM_ID } from "@/lib/analytics";
import { GOOGLE_MAPS_URL, PHONE_NUMBER_TEL, SITE_URL } from "@/lib/site";

// JSON-LD LocalBusiness (Docs/BACKEND.md sección 5). Dirección y geo del showroom de Carabanchel
// añadidos 2026-11-27 (confirmados por el cliente).
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "La Reina de la Casa",
  url: SITE_URL,
  image: `${SITE_URL}/logo.webp`,
  telephone: PHONE_NUMBER_TEL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle de la Vía, 30",
    addressLocality: "Madrid",
    addressRegion: "Comunidad de Madrid",
    postalCode: "28019",
    addressCountry: "ES",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.3860325,
    longitude: -3.7200336,
  },
  areaServed: "Comunidad de Madrid",
  hasMap: GOOGLE_MAPS_URL,
  // Perfiles oficiales: la ficha de Google Business Profile (showroom de C. de la Vía 30) y las
  // redes. Ayuda a Google a asociar la web con su ficha de Maps (2026-11-27).
  sameAs: [
    GOOGLE_MAPS_URL,
    "https://www.facebook.com/lrcencimeras",
    "https://www.instagram.com/encimeras_lrc",
  ],
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "16:00",
      closes: "20:00",
    },
  ],
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* GTM solo en las páginas de marketing (no en /studio, que cuelga de app/layout.tsx
          directamente). El consentimiento por defecto (denegado) ya se fijó en app/layout.tsx
          con beforeInteractive, antes de que este script pueda ejecutarse. */}
      {GTM_ID && (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      {GTM_ID && (
        <Script id="gtm-loader" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      <Header />
      {children}
      <Footer />
      <WhatsAppButton />
      <ProjectWizardButton />
      <CookieBanner />
    </>
  );
}
