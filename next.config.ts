import type { NextConfig } from "next";

// Cabeceras de seguridad básicas para todas las rutas. No se añade Content-Security-Policy: GTM
// carga scripts de terceros que se configuran desde su interfaz, y una CSP estricta rompería las
// etiquetas en cuanto alguien añada una nueva sin tocar este archivo.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Las URLs de spam del WordPress hackeado terminan en "/" (/casinos-andorra/). Con la redirección
  // automática de Next, Google recibía 308 → /casinos-andorra → 410 y las clasificaba como
  // "Página con redirección" (303 URLs en Search Console, 2026-12-08) en vez de eliminadas.
  // Desactivándola, proxy.ts responde 410 directamente y hace él la redirección de las páginas reales.
  skipTrailingSlashRedirect: true,
  images: {
    // Necesario para servir con next/image las imágenes subidas a Sanity (p. ej.
    // siteSettings.heroImage) — sin esto, cualquier <Image src={urlFor(...)...}> lanza un error
    // en tiempo de ejecución por host externo no permitido.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
    // Next 16 solo permite las calidades listadas (por defecto [75]). 60 lo usa la imagen del Hero,
    // que va bajo una capa oscura del 88 %: la pérdida no se ve y baja el LCP en móvil (era 5,5 s
    // en PageSpeed, 2026-11-27).
    qualities: [60, 75],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
