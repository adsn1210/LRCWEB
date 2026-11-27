// Dominio canónico: lareinadelacasa.com sin "www" (decisión 2026-09-04, coincide con el flujo de
// datos de GA4). www.lareinadelacasa.com debe redirigir (301) a este, no convivir como sitio propio.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lareinadelacasa.com";

// Número real de WhatsApp de LRC (+34 602 02 34 56), confirmado 2026-09-04. Fuente única para
// que WhatsAppButton y la página de contacto no puedan desincronizarse.
export const WHATSAPP_URL = `https://wa.me/34602023456?text=${encodeURIComponent(
  "Hola, me gustaría pedir información sobre una encimera o reforma.",
)}`;

// Mismo número que WhatsApp (+34 602 02 34 56), confirmado 2026-09-07 — LRC solo tiene una línea
// para ambos canales. Fuente única para que los enlaces de teléfono del sitio (PhoneMenu, JSON-LD,
// aviso legal) no puedan desincronizarse entre sí ni del número de WhatsApp de arriba.
export const PHONE_NUMBER_DISPLAY = "+34 602 02 34 56";
export const PHONE_NUMBER_TEL = "+34602023456";

export const CONTACT_EMAIL = "info@lareinadelacasa.com";

// Dirección del showroom confirmada 2026-11-27: local de Carabanchel (mismo local que aparece
// en Google Maps como "La Reina de la Casa (usera)"). Al rellenarla, añadir también address/geo
// al JSON-LD de app/(marketing)/layout.tsx — ya añadido en la misma fecha.
export const SHOWROOM_ADDRESS = "C. de la Vía, 30, Carabanchel, 28019 Madrid";

// Ficha de Google Maps del showroom (cid de la ficha de Google Business Profile de C. de la Vía 30).
// La usan el botón "Cómo llegar" de /contacto y el sameAs del JSON-LD.
export const GOOGLE_MAPS_URL = "https://maps.google.com/?cid=14033418061005246333";

// Zonas de trabajo: las mismas que la ficha de Google Business Profile (actualizada 2026-11-27).
// Fuente única para el texto de las páginas de servicio y el areaServed del JSON-LD, para que web
// y ficha de Google digan lo mismo (coherencia que Google tiene en cuenta en el SEO local).
export const SERVICE_AREAS = [
  "Madrid capital",
  "Carabanchel",
  "Usera",
  "Arganzuela",
  "Centro",
  "Retiro",
  "Moncloa-Aravaca",
  "Getafe",
  "Leganés",
  "Alcorcón",
  "Móstoles",
  "Fuenlabrada",
  "Parla",
  "Alcalá de Henares",
  "Torrejón de Ardoz",
  "Alcobendas",
] as const;
