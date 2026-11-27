"use client";

import type { ReactNode } from "react";
import { GOOGLE_MAPS_URL } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

type TrackedMapLinkProps = {
  className?: string;
  children: ReactNode;
  source: string;
};

// Enlace a la ficha de Google Maps del showroom que dispara map_click (conversión prevista en
// Docs/BACKEND.md sección 6). Se usa un enlace y no un mapa embebido: el iframe de Google Maps
// instala cookies de terceros antes de que el usuario responda al banner de consentimiento.
export function TrackedMapLink({ className, children, source }: TrackedMapLinkProps) {
  return (
    <a
      href={GOOGLE_MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("map_click", { source })}
      className={className}
    >
      {children}
    </a>
  );
}
