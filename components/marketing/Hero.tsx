import { getImageProps } from "next/image";
import Link from "next/link";
import { PinIcon } from "@/components/ui/icons";

type HeroCta = { label: string; href: string };

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: HeroCta;
  secondaryCta?: HeroCta;
  note?: string;
  imageUrl?: string;
};

// GIF transparente de 1×1 en línea: es lo que "carga" el <img> en móvil, sin petición de red.
const TRANSPARENT_PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const BRAND_GRADIENT =
  "radial-gradient(1100px 600px at 15% 20%, rgba(214,169,154,.45), transparent 60%), radial-gradient(900px 700px at 85% 85%, rgba(159,165,170,.4), transparent 60%)";
const PHOTO_OVERLAY = "linear-gradient(115deg, rgba(34,31,27,.88), rgba(34,31,27,.55) 55%, rgba(34,31,27,.35))";

export function Hero({ eyebrow, title, description, primaryCta, secondaryCta, note, imageUrl }: HeroProps) {
  // La foto de fondo solo se descarga desde md (768 px). En móvil era el elemento LCP y en
  // PageSpeed tardaba ~5,5 s con 4G simulado; ahí se muestra el degradado de marca (decisión del
  // cliente, 2026-11-27). <picture> + getImageProps es el patrón de "art direction" de Next 16:
  // con `hidden md:block` el navegador la descargaría igualmente.
  const desktopImage = imageUrl
    ? getImageProps({ src: imageUrl, alt: "", fill: true, sizes: "100vw", quality: 60 }).props
    : null;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#2b2621] via-[#423a32] to-[#59493c] py-20 md:py-32">
      {desktopImage && (
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopImage.srcSet} sizes={desktopImage.sizes} />
          <img
            src={TRANSPARENT_PIXEL}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
      )}
      {/* Degradado de marca: siempre en móvil, y en escritorio cuando aún no hay foto en Sanity. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${desktopImage ? "md:hidden" : ""}`}
        style={{ background: BRAND_GRADIENT }}
      />
      {/* Con foto (escritorio): capa oscura para que el texto blanco se siga leyendo bien. */}
      {desktopImage && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{ background: PHOTO_OVERLAY }}
        />
      )}
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-beige">{eyebrow}</p>
          <h1 className="mt-3.5 font-serif text-4xl font-semibold text-white md:text-5xl">{title}</h1>
          <p className="mt-5 text-base leading-relaxed text-white/85">{description}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={primaryCta.href}
              className="flex h-12 items-center justify-center bg-accent-700 px-7 text-[15px] font-semibold text-base-50 transition hover:bg-accent-600"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="flex h-12 items-center justify-center border border-white/70 px-7 text-[15px] font-semibold text-white transition hover:bg-white hover:text-ink-900"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
          {note && (
            <div className="mt-8 flex items-center gap-2.5 text-white/70">
              <PinIcon className="h-4 w-4" />
              <span className="text-sm">{note}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
