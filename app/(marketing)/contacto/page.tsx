import type { Metadata } from "next";
import { ProjectWizard } from "@/components/forms/ProjectWizard";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PhoneMenu } from "@/components/ui/PhoneMenu";
import { TrackedEmailLink } from "@/components/ui/TrackedEmailLink";
import { TrackedWhatsAppLink } from "@/components/ui/TrackedWhatsAppLink";
import { TrackedMapLink } from "@/components/ui/TrackedMapLink";
import { CONTACT_EMAIL, PHONE_NUMBER_DISPLAY, SHOWROOM_ADDRESS } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Presupuesto de encimeras y reformas | La Reina de la Casa",
  description:
    "Pide presupuesto sin compromiso para tu encimera o reforma en Madrid: teléfono, WhatsApp, email y formulario de contacto.",
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <main className="flex-1">
      <section className="border-b border-base-200 bg-base-100 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Contacto</p>
          <h1 className="mt-2.5 font-serif text-4xl font-semibold text-ink-900 md:text-5xl">Hablemos de tu proyecto</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-700">
            Cuéntanos qué necesitas y te respondemos con un presupuesto sin compromiso. Si lo prefieres, también
            puedes llamarnos o escribirnos directamente por WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:grid-cols-2 md:px-8">
          <ProjectWizard sourcePage="/contacto" />

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <PhoneMenu source="contacto_page" className="flex items-center gap-3 text-base font-semibold text-ink-900">
                <PhoneIcon className="h-5 w-5 text-accent-600" />
                {PHONE_NUMBER_DISPLAY}
              </PhoneMenu>
              <TrackedWhatsAppLink
                source="contacto_page"
                className="flex items-center gap-3 text-base font-semibold text-ink-900"
                aria-label="Escríbenos por WhatsApp"
              >
                <WhatsAppIcon className="h-5 w-5 text-accent-600" />
                Escríbenos por WhatsApp
              </TrackedWhatsAppLink>
              <TrackedEmailLink source="contacto_page" className="flex items-center gap-3 text-base font-semibold text-ink-900">
                <MailIcon className="h-5 w-5 text-accent-600" />
                {CONTACT_EMAIL}
              </TrackedEmailLink>
              {SHOWROOM_ADDRESS && (
                <p className="flex items-start gap-3 text-base text-ink-700">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" />
                  {SHOWROOM_ADDRESS}
                </p>
              )}
              <p className="flex items-start gap-3 text-base text-ink-700">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" />
                <span>
                  Lunes a sábado
                  <br />
                  8:00–14:00 y 16:00–20:00
                </span>
              </p>
            </div>

            <div className="border border-base-200 bg-base-100 p-7">
              <h2 className="font-serif text-2xl font-semibold text-ink-900">Visita nuestro showroom</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-700">
                En C. de la Vía, 30 (Carabanchel, junto a Plaza Elíptica) puedes ver y tocar muestras reales de
                porcelánico, cuarzo compacto y granito antes de decidir. Trabajamos en Madrid capital y en toda la
                Comunidad de Madrid.
              </p>
              <TrackedMapLink
                source="contacto_page"
                className="mt-5 inline-flex min-h-11 items-center gap-2 bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-700 focus-visible:ring-2 focus-visible:ring-accent-500"
              >
                <PinIcon className="h-4 w-4" />
                Cómo llegar en Google Maps
              </TrackedMapLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
