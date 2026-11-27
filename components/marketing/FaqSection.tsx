import type { Faq } from "@/lib/content/service-faqs";

type FaqSectionProps = {
  title: string;
  faqs: Faq[];
  className?: string;
};

// Preguntas frecuentes visibles + JSON-LD FAQPage con exactamente el mismo texto (Google exige que
// el marcado coincida con lo que ve el usuario). <details> nativo: accesible por teclado y sin JS.
export function FaqSection({ title, faqs, className = "" }: FaqSectionProps) {
  if (faqs.length === 0) return null;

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
    <section className={`py-14 md:py-20 ${className}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Preguntas frecuentes</p>
        <h2 className="mt-2.5 font-serif text-3xl font-semibold text-ink-900 md:text-4xl">{title}</h2>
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
  );
}
