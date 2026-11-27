import type { MaterialSlug, ServiceSlug } from "@/lib/slugs";

export type Faq = { question: string; answer: string };

// Preguntas frecuentes por servicio. Se muestran en la página y se publican como JSON-LD
// FAQPage para optar a resultados enriquecidos en Google. Las respuestas solo afirman lo que ya
// dice el resto de la web (fabricación propia, plantillado, presupuesto cerrado, zona de trabajo):
// no añadir precios, plazos ni años de garantía sin confirmarlos antes con LRC.
export const serviceFaqs: Record<ServiceSlug, Faq[]> = {
  "encimeras-de-cocina": [
    {
      question: "¿Qué material de encimera es mejor: porcelánico, cuarzo compacto o granito?",
      answer:
        "Depende de cómo uses la cocina. El porcelánico aguanta muy bien el calor y las rayaduras, el cuarzo compacto es no poroso y muy fácil de limpiar, y el granito es piedra natural con vetas únicas en cada pieza. En la visita te enseñamos muestras reales de los tres y te recomendamos el que mejor encaja contigo.",
    },
    {
      question: "¿Puedo cambiar solo la encimera sin reformar toda la cocina?",
      answer:
        "Sí. Sustituimos la encimera sola sobre los muebles que ya tienes: tomamos plantilla, fabricamos la pieza nueva en nuestro taller, retiramos la antigua y la instalamos en la misma visita.",
    },
    {
      question: "¿Cómo tomáis las medidas de la encimera?",
      answer:
        "Vamos a tu vivienda y tomamos plantilla exacta de la encimera, incluidos los huecos del fregadero, la placa y los remates, para que la pieza encaje al milímetro.",
    },
    {
      question: "¿Quién instala la encimera?",
      answer:
        "Nuestro propio equipo. No subcontratamos el montaje, así que si algo no encaja a la primera respondemos nosotros directamente.",
    },
    {
      question: "¿En qué zonas instaláis encimeras?",
      answer:
        "En Madrid capital y en toda la Comunidad de Madrid. Si tienes dudas sobre tu localidad, escríbenos y te lo confirmamos.",
    },
  ],
  "reformas-de-cocina": [
    {
      question: "¿Os encargáis de toda la reforma de la cocina o solo de los muebles?",
      answer:
        "De toda la reforma: demolición, fontanería, electricidad, mobiliario a medida, encimera e instalación de electrodomésticos, con un único equipo y un único interlocutor.",
    },
    {
      question: "¿Hay que cambiar la distribución para reformar la cocina?",
      answer:
        "No necesariamente. Hacemos tanto reformas completas, quitando tabiques y cambiando instalaciones, como renovaciones que mantienen la distribución y cambian mobiliario y encimera. En la primera visita te decimos qué necesita tu cocina.",
    },
    {
      question: "¿El presupuesto de la reforma de cocina es cerrado?",
      answer:
        "Sí. Tras visitar la cocina te damos un presupuesto cerrado por el proyecto completo, sin sorpresas durante la obra.",
    },
    {
      question: "¿Fabricáis vosotros los muebles de cocina?",
      answer:
        "Sí, fabricamos el mobiliario a medida y la encimera en nuestro taller, adaptados al espacio y a cómo usas la cocina: en L, en U, lineal o con isla.",
    },
  ],
  "reformas-de-bano": [
    {
      question: "¿Qué incluye vuestra reforma de baño?",
      answer:
        "Demolición del baño actual, nuevas instalaciones si hacen falta, alicatado y solado, sanitarios, grifería, mampara y encimera de baño a medida.",
    },
    {
      question: "¿Podéis cambiar la bañera por un plato de ducha?",
      answer:
        "Sí, es uno de los trabajos que más hacemos. Lo valoramos en la visita junto con el estado de los desagües y la instalación.",
    },
    {
      question: "¿Qué materiales usáis en los baños?",
      answer:
        "Gres porcelánico de gran formato para suelo y paredes por su resistencia a la humedad y sus juntas mínimas, y porcelánico, cuarzo compacto o granito para la encimera del baño.",
    },
    {
      question: "¿Me dais un presupuesto antes de empezar?",
      answer: "Sí, visitamos el baño y te damos un presupuesto cerrado para todo el proyecto antes de empezar la obra.",
    },
  ],
  "reformas-integrales": [
    {
      question: "¿Hacéis reformas integrales llave en mano?",
      answer:
        "Sí. Coordinamos con nuestro propio equipo redistribución, instalaciones de electricidad y fontanería, suelos, alicatados, pintura, carpintería, cocina y baños, con un único punto de contacto.",
    },
    {
      question: "¿Reformáis locales comerciales además de viviendas?",
      answer:
        "Sí, adaptamos locales comerciales a un nuevo uso: cambio de distribución, instalaciones nuevas, suelos, pintura y carpintería.",
    },
    {
      question: "¿Cómo es el presupuesto de una reforma integral?",
      answer:
        "Te damos un presupuesto cerrado y detallado por partidas desde el principio, para que sepas qué incluye cada parte de la obra.",
    },
    {
      question: "¿En qué zonas hacéis reformas integrales?",
      answer:
        "En Madrid capital y en toda la Comunidad de Madrid. Cuéntanos dónde está la vivienda o el local y te lo confirmamos.",
    },
  ],
};

// Materiales relacionados con cada servicio, para enlazado interno desde la página de servicio.
export const serviceMaterials: Record<ServiceSlug, MaterialSlug[]> = {
  "encimeras-de-cocina": ["porcelanico", "cuarzo-compacto", "granito"],
  "reformas-de-cocina": ["porcelanico", "cuarzo-compacto", "granito"],
  "reformas-de-bano": ["porcelanico", "cuarzo-compacto", "granito"],
  "reformas-integrales": [],
};
