import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/marketing/Hero";
import { ProcessSteps } from "@/components/marketing/ProcessSteps";
import { ProjectCard } from "@/components/marketing/ProjectCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import Link from "next/link";
import { getServiceBySlug, services } from "@/lib/content/services";
import { getMaterialBySlug } from "@/lib/content/materials";
import { serviceFaqs, serviceMaterials } from "@/lib/content/service-faqs";
import { getProjects, toProjectCardData } from "@/lib/sanity-projects";
import { SERVICE_AREAS, SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.title} | La Reina de la Casa`,
    description: service.metaDescription,
    path: `/servicios/${service.slug}`,
  });
}

export default async function ServicioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const projects = await getProjects();
  const relatedProjects = projects.filter((p) => p.serviceSlug === service.slug).slice(0, 3);

  const faqs = serviceFaqs[service.slug];
  const relatedMaterials = serviceMaterials[service.slug]
    .map((m) => getMaterialBySlug(m))
    .filter((m) => m !== undefined);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    // @id enlaza con el LocalBusiness del layout en vez de duplicar la empresa.
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Comunidad de Madrid" },
      ...SERVICE_AREAS.map((name) => ({ "@type": "Place", name })),
    ],
    description: service.metaDescription,
    url: `${SITE_URL}/servicios/${service.slug}`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Hero
        eyebrow={service.eyebrow}
        title={service.heroTitle}
        description={service.heroDescription}
        primaryCta={{ label: "Pide presupuesto gratis", href: "/contacto" }}
        secondaryCta={{ label: "Ver proyectos", href: "/proyectos" }}
        imageUrl={service.heroImage}
      />

      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Servicios" }, { label: service.title }]} />

      <section className="py-14 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:grid-cols-3 md:px-8">
          <div className="flex flex-col gap-5 md:col-span-2">
            {service.intro.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-ink-700">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="border border-base-200 bg-base-100 p-7">
            <p className="text-xs font-bold uppercase tracking-wide text-ink-900">Qué incluye</p>
            <ul className="mt-4 flex flex-col gap-3">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProcessSteps className="bg-base-100" eyebrow="Cómo trabajamos" title="Nuestro proceso" steps={service.processSteps} />

      {relatedMaterials.length > 0 && (
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Materiales</p>
            <h2 className="mt-2.5 font-serif text-3xl font-semibold text-ink-900 md:text-4xl">
              Materiales que trabajamos
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {relatedMaterials.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/materiales/${m.slug}`}
                    className="block border border-base-200 bg-base-50 p-6 transition-colors hover:border-accent-500 focus-visible:ring-2 focus-visible:ring-accent-500"
                  >
                    <span className="font-sans text-lg font-semibold text-ink-900">Encimeras de {m.title.toLowerCase()}</span>
                    <span className="mt-2 block text-sm text-accent-600">Ver acabados y ventajas →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-base-100 py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Preguntas frecuentes</p>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold text-ink-900 md:text-4xl">
            Dudas sobre {service.title.toLowerCase()}
          </h2>
          <div className="mt-8 flex flex-col divide-y divide-base-200 border-y border-base-200">
            {faqs.map((f) => (
              <details key={f.question} className="group py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-sans text-base font-semibold text-ink-900 focus-visible:ring-2 focus-visible:ring-accent-500">
                  {f.question}
                  <span className="text-accent-600 transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-base leading-relaxed text-ink-700">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Dónde trabajamos</p>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold text-ink-900 md:text-4xl">
            {service.title} en Madrid y alrededores
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-700">
            Trabajamos en toda la Comunidad de Madrid desde nuestro showroom de Carabanchel (C. de la Vía, 30), donde
            puedes ver muestras y acabados antes de decidir. Estas son algunas de las zonas donde más trabajamos:
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {SERVICE_AREAS.map((area) => (
              <li key={area} className="border border-base-200 bg-base-50 px-3 py-1.5 text-sm text-ink-700">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="py-14 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="mb-10">
              <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Proyectos relacionados</p>
              <h2 className="mt-2.5 font-serif text-3xl font-semibold text-ink-900 md:text-4xl">
                Ejemplos de {service.title.toLowerCase()}
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.id} {...toProjectCardData(p)} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </main>
  );
}
