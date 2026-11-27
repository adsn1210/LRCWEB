import type { MaterialSlug } from "@/lib/slugs";
import type { Faq } from "@/lib/content/service-faqs";

// Preguntas frecuentes por material (JSON-LD FAQPage + bloque visible). Responden a búsquedas de
// comparación muy habituales ("porcelánico o cuarzo", "¿el granito se mancha?") usando solo lo que
// ya afirma lib/content/materials.ts. No añadir precios ni marcas concretas sin confirmarlo con LRC.
export const materialFaqs: Record<MaterialSlug, Faq[]> = {
  porcelanico: [
    {
      question: "¿Se puede poner una sartén caliente sobre una encimera de porcelánico?",
      answer:
        "Sí. El porcelánico técnico se fabrica a altísima temperatura y resiste el calor directo sin marcarse, así que puedes apoyar una sartén recién sacada del fuego sin salvamanteles.",
    },
    {
      question: "¿La encimera de porcelánico se raya o se mancha?",
      answer:
        "Es prácticamente inmune a rayaduras y cortes, y al no ser poroso no absorbe líquidos ni olores. El punto más delicado son los golpes secos en los bordes.",
    },
    {
      question: "¿Qué diferencia hay entre porcelánico y cuarzo compacto?",
      answer:
        "Los dos son no porosos y fáciles de limpiar. El porcelánico aguanta el calor directo sin salvamanteles; el cuarzo compacto ofrece una gama de colores muy amplia pero conviene usar salvamanteles con ollas muy calientes por las resinas de su composición.",
    },
    {
      question: "¿Cómo se limpia una encimera de porcelánico?",
      answer: "Con agua y jabón neutro, sin productos abrasivos. No necesita sellado ni tratamientos periódicos.",
    },
  ],
  "cuarzo-compacto": [
    {
      question: "¿Qué es el cuarzo compacto?",
      answer:
        "Es una piedra artificial fabricada con cuarzo natural y resinas. Tiene una superficie uniforme y no porosa, con una gama de colores y texturas muy amplia, incluidas imitaciones de mármol.",
    },
    {
      question: "¿El cuarzo compacto aguanta el calor?",
      answer:
        "No es recomendable apoyar ollas o sartenes muy calientes directamente: por las resinas de su composición conviene usar salvamanteles. Si cocinas mucho con calor fuerte, el porcelánico o el granito pueden encajarte mejor.",
    },
    {
      question: "¿Las encimeras de cuarzo se manchan?",
      answer:
        "Al no ser porosas son muy resistentes a manchas de vino, aceite, café o limón, y no necesitan sellado. Basta con agua y jabón neutro.",
    },
    {
      question: "¿Silestone es cuarzo compacto?",
      answer: "Sí, Silestone es la marca más conocida de encimeras de cuarzo compacto.",
    },
  ],
  granito: [
    {
      question: "¿El granito es bueno para encimera de cocina?",
      answer:
        "Sí. Es piedra natural de máxima dureza, prácticamente imposible de rayar con el uso normal, aguanta el calor directo y dura décadas. Además cada pieza tiene vetas únicas.",
    },
    {
      question: "¿El granito se mancha?",
      answer:
        "Es ligeramente poroso, por eso recomendamos un sellado inicial y algún repaso puntual con los años según el uso. Con eso y una limpieza con agua y jabón neutro se mantiene bien.",
    },
    {
      question: "¿Puedo elegir la plancha exacta de granito?",
      answer:
        "Sí. Como cada pieza es distinta, en la visita te enseñamos las planchas disponibles para que elijas la que mejor combina con tu cocina.",
    },
    {
      question: "¿Granito o porcelánico?",
      answer:
        "Los dos resisten muy bien el calor y las rayaduras. El granito aporta el veteado único de la piedra natural y necesita sellado; el porcelánico no es poroso y no necesita ningún tratamiento.",
    },
  ],
};
