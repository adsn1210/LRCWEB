import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// La web anterior (WordPress) fue hackeada y publicó miles de páginas de spam de casinos
// (/ruleta-maquina/, /casinoeuro-casino-bono-.../, /?p=9790...). Search Console seguía teniendo
// más de 4.000 de esas URLs en noviembre de 2026. Responder 410 Gone (en vez de 404 o, peor, 200
// con la home para las URLs `?p=`) le dice a Google que se han eliminado a propósito y las saca
// del índice antes. Detectado en Search Console → Páginas → "Rastreada: actualmente sin indexar".

// Parámetros de consulta típicos de WordPress: ninguna ruta de la web actual los usa.
const WORDPRESS_QUERY_PARAMS = ["p", "page_id", "cat", "attachment_id"];

// Rutas propias de WordPress que ya no existen.
const WORDPRESS_PATH = /^\/(wp-admin|wp-content|wp-includes|wp-json|feed|comments|category|tag|author)(\/|$)|\.php$|\/feed\/?$/i;

// Palabras del spam inyectado (español, italiano e inglés, que es lo que aparece en el informe).
// Ninguna página real de una empresa de encimeras y reformas las contiene en la URL.
const SPAM_WORDS =
  /casino|ruleta|roulette|blackjack|black-jack|tragaperras|tragamonedas|tragamoneda|slot|bingo|poker|apuesta|scommess|giochi|gioca|jackpot|bono-sin-deposito|giros-gratis|free-spins|bonus|betting|lotto|loteria|jugar-/i;

function isSpamOrLegacy(request: NextRequest): boolean {
  const { pathname, searchParams } = request.nextUrl;
  if (WORDPRESS_QUERY_PARAMS.some((param) => searchParams.has(param))) return true;
  if (WORDPRESS_PATH.test(pathname)) return true;
  // decodeURIComponent: las URLs de spam llegan con acentos codificados (ruleta-n%C3%BAmeros...).
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // URL mal codificada: se evalúa tal cual.
  }
  return SPAM_WORDS.test(decoded);
}

export function proxy(request: NextRequest) {
  if (!isSpamOrLegacy(request)) {
    // `skipTrailingSlashRedirect` (next.config.ts) desactiva la redirección automática de Next, así
    // que se replica aquí para las páginas reales: /contacto/ → 308 → /contacto.
    const { pathname } = request.nextUrl;
    if (pathname.length > 1 && pathname.endsWith("/")) {
      // new URL y no nextUrl.clone(): NextURL vuelve a poner la barra final al serializar.
      const url = new URL(request.url);
      url.pathname = pathname.replace(/\/+$/, "") || "/";
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }
  return new NextResponse("410 Gone - Esta página ya no existe.", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400",
    },
  });
}

export const config = {
  // Fuera: assets de Next, el Studio de Sanity, la API, y archivos con extensión que no sean .php
  // (imágenes, robots.txt, sitemap.xml, iconos...).
  matcher: [
    "/((?!_next/|studio|api/|.*\\.(?:png|jpe?g|webp|avif|gif|svg|ico|txt|xml|webmanifest|woff2?|css|js|map)$).*)",
  ],
};
