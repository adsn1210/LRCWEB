import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hero } from "@/components/marketing/Hero";
import { ProjectCard } from "@/components/marketing/ProjectCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FaqSection } from "@/components/marketing/FaqSection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TrackedMapLink } from "@/components/ui/TrackedMapLink";
import { services } from "@/lib/content/services";
import { getZoneBySlug, zones } from "@/lib/content/zones";
import { getProjects, toProjectCardData } from "@/lib/sanity-projects";
import { SHOWROOM_ADDRESS, SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export function generateStaticParams() {
  return zones.map((z) => ({ slug: z.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const zone = getZoneBySlug(slug);
  if (!zone) return {};
  return pageMetadata({ title: zone.seoTitle, description: zone.metaDescription, path: `/zonas/${zone.slug}` });
}

// Comparación sin tildes ni mayúsculas: en Sanity el municipio se escribe a mano ("Leganes", "leganés").
function normalize(value: string): string {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();
}

export default async function ZonaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const zone = getZoneBySlug(slug);
  if (!zone) notFound();

  const municipalities = new Set(zone.projectMunicipalities.map(normalize));
  const projects = (await getProjects())
    .filter((p) => p.municipality && municipalities.has(normalize(p.municipality)))
    .slice(0, 3);

  const otherZones = zones.filter((z) => z.slug !== zone.slug);

  // Service con areaServed concreto: refuerza la relación zona ↔ negocio sin duplicar el
  // LocalBusiness del layout (se enlaza por @id).
  const zoneJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Encimeras de cocina y reformas",
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "Place", name: zone.name },
    url: `${SITE_URL}/zonas/${zone.slug}`,
    description: zone.metaDescription,
  };

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(zoneJsonLd) }} />

      <Hero
        eyebrow={zone.name}
        title={zone.heroTitle}
        description={zone.heroDescription}
        primaryCta={{ label: "Pide presupuesto gratis", href: "/contacto" }}
        secondaryCta={{ label: "Ver proyectos", href: "/proyectos" }}
        imageUrl="/images/servicios/encimeras-de-cocina.jpg"
      />

      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Zonas" }, { label: zone.name }]} />

      <section className="py-14 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:grid-cols-3 md:px-8">
          <div className="flex flex-col gap-5 md:col-span-2">
            {zone.intro.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-ink-700">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="border border-base-200 bg-base-100 p-7">
            <p className="text-xs font-bold uppercase tracking-wide text-ink-900">Nuestro showroom</p>
            <p className="mt-4 text-sm text-ink-700">{SHOWROOM_ADDRESS}</p>
            {zone.distanceKm !== null && zone.distanceKm > 0 && (
              <p className="mt-2 text-sm text-ink-700">A unos {zone.distanceKm} km de {zone.name}.</p>
            )}
            <p className="mt-2 text-sm text-ink-700">Lunes a sábado, 8:00–14:00 y 16:00–20:00.</p>
            <TrackedMapLink
              source={`zona-${zone.slug}`}
              className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-accent-600 hover:underline focus-visible:ring-2 focus-visible:ring-accent-500"
            >
              Cómo llegar →
            </TrackedMapLink>
          </div>
        </div>
      </section>

      <section className="bg-base-100 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Qué hacemos</p>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold text-ink-900 md:text-4xl">
            Servicios en {zone.name}
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/servicios/${s.slug}`}
                  className="block h-full border border-base-200 bg-base-50 p-6 transition-colors hover:border-accent-500 focus-visible:ring-2 focus-visible:ring-accent-500"
                >
                  <span className="font-sans text-lg font-semibold text-ink-900">
                    {s.title} en {zone.name}
                  </span>
                  <span className="mt-2 block text-sm text-ink-700">{s.highlights.slice(0, 2).join(" · ")}</span>
                  <span className="mt-3 block text-sm text-accent-600">Ver el servicio →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Dónde trabajamos</p>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold text-ink-900 md:text-4xl">Barrios de {zone.name}</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {zone.neighbourhoods.map((n) => (
              <li key={n} className="border border-base-200 bg-base-50 px-3 py-1.5 text-sm text-ink-700">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="bg-base-100 py-14 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="mb-10">
              <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Proyectos</p>
              <h2 className="mt-2.5 font-serif text-3xl font-semibold text-ink-900 md:text-4xl">
                Trabajos en {zone.name}
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {projects.map((p) => (
                <ProjectCard key={p.id} {...toProjectCardData(p)} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection title={`Dudas frecuentes en ${zone.name}`} faqs={zone.faqs} />

      <section className="bg-base-100 py-12">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-ink-900">También trabajamos en</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {otherZones.map((z) => (
              <li key={z.slug}>
                <Link href={`/zonas/${z.slug}`} className="text-sm text-accent-600 hover:underline">
                  {z.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
