import type { Faq } from "@/lib/content/service-faqs";

// Páginas locales /zonas/[slug] (SEO local, 2026-12-08). Search Console muestra que la gente busca
// "reformas cocinas en parla", "muebles cocina carabanchel madrid", "cocinas alcalá de henares"...
// y la web no tenía ninguna página que respondiera a esas búsquedas.
//
// Regla para que no sean "doorway pages" (Google las penaliza): cada zona tiene texto propio y
// datos verificables (distancia al showroom, barrios reales, relación real del negocio con la zona).
// Nada de precios, plazos ni promesas que el cliente no haya confirmado. Solo se crean zonas
// cercanas al showroom de C. de la Vía 30 o con relación real con LRC; antes de añadir otra,
// escribir contenido propio para ella, no copiar y cambiar el nombre.
//
// distanceKm: distancia en línea recta desde el showroom (40.3860, -3.7200) al centro del
// municipio o distrito, redondeada. Se muestra como "unos X km", no como tiempo de llegada.

export type ZoneContent = {
  slug: string;
  name: string;
  // ≤ 60 caracteres, palabra clave + zona primero y marca al final (mismo criterio que servicios).
  seoTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroDescription: string;
  distanceKm: number | null;
  intro: string[];
  neighbourhoods: string[];
  // Valores de `municipality` de Sanity que cuentan como esta zona (para mostrar sus proyectos).
  projectMunicipalities: string[];
  faqs: Faq[];
};

const showroomFaq = (name: string): Faq => ({
  question: `¿Puedo ver muestras de encimeras cerca de ${name}?`,
  answer:
    "Sí. En nuestro showroom de C. de la Vía, 30 (Carabanchel, junto a Usera) tienes muestras reales de porcelánico, cuarzo compacto y granito para ver colores, texturas y cantos antes de decidir. Abrimos de lunes a sábado de 8:00 a 14:00 y de 16:00 a 20:00.",
});

const measureFaq = (name: string): Faq => ({
  question: `¿Venís a medir a domicilio en ${name}?`,
  answer:
    "Sí. Tomamos medidas y plantilla en tu propia cocina, con los cortes de fregadero y placa incluidos, para que la encimera se fabrique al milímetro. La instalación la hace nuestro propio equipo, que además retira la encimera antigua.",
});

export const zones: ZoneContent[] = [
  {
    slug: "usera-carabanchel",
    name: "Usera y Carabanchel",
    seoTitle: "Encimeras y cocinas en Usera y Carabanchel | La Reina de la Casa",
    metaDescription:
      "Showroom de encimeras en C. de la Vía 30, entre Usera y Carabanchel: ven a ver muestras de porcelánico, cuarzo y granito. Medimos e instalamos. Presupuesto gratis.",
    heroTitle: "Encimeras y reformas de cocina en Usera y Carabanchel",
    heroDescription:
      "Estamos en tu barrio: nuestro showroom está en C. de la Vía, 30, entre Usera y Carabanchel. Ven a ver las muestras y te medimos la cocina sin compromiso.",
    distanceKm: 0,
    intro: [
      "Usera y Carabanchel son nuestro barrio. El showroom de C. de la Vía, 30 está entre los dos distritos, así que si vives por la zona puedes pasarte a ver las muestras en persona, tocar los acabados y comparar porcelánico, cuarzo compacto y granito con la luz real, no en una foto.",
      "En estos distritos abundan los pisos de los años 60 y 70 con cocinas estrechas y en galería, donde cada centímetro cuenta. Por eso tomamos plantilla en la propia cocina antes de fabricar: paredes que no están a escuadra, rodapiés, ventanas y salidas de agua se resuelven en el taller, no el día de la instalación.",
      "Hacemos desde el cambio de una encimera sola, sin tocar los muebles, hasta la reforma completa de cocina o baño. Y al estar tan cerca, las visitas de medición y de revisión se organizan con facilidad.",
    ],
    neighbourhoods: [
      "Opañel",
      "Comillas",
      "Vista Alegre",
      "Puerta Bonita",
      "Abrantes",
      "San Isidro",
      "Buenavista",
      "Moscardó",
      "Almendrales",
      "Pradolongo",
      "Zofío",
      "Orcasitas",
      "San Fermín",
    ],
    projectMunicipalities: ["Usera", "Carabanchel", "Madrid"],
    faqs: [
      {
        question: "¿Dónde está exactamente vuestro showroom?",
        answer:
          "En C. de la Vía, 30, 28019 Madrid, dentro de la tienda Triple B (es el rótulo que verás en la fachada), entre Carabanchel y Usera. Abrimos de lunes a sábado de 8:00 a 14:00 y de 16:00 a 20:00.",
      },
      measureFaq("Usera y Carabanchel"),
      {
        question: "¿Hacéis solo la encimera o también la cocina completa?",
        answer:
          "Las dos cosas. Podemos cambiar únicamente la encimera, aprovechando tus muebles actuales, o llevar la reforma completa de la cocina: distribución, muebles a medida, encimera e instalaciones, con un único equipo.",
      },
    ],
  },
  {
    slug: "parla",
    name: "Parla",
    seoTitle: "Encimeras y reformas de cocina en Parla | La Reina de la Casa",
    metaDescription:
      "Encimeras a medida y reformas de cocina y baño en Parla. Antes teníamos tienda en la calle Valladolid; hoy te atendemos desde Carabanchel. Presupuesto gratis.",
    heroTitle: "Encimeras y reformas de cocina en Parla",
    heroDescription:
      "Quizá nos conozcas de nuestra antigua tienda de la calle Valladolid. Seguimos trabajando en Parla, ahora desde nuestro showroom de Carabanchel.",
    distanceKm: 17,
    intro: [
      "Durante un tiempo tuvimos tienda en Parla, en la calle Valladolid. Ese local ya está cerrado: nos trasladamos a C. de la Vía, 30, en Carabanchel. Pero seguimos trabajando en Parla igual que antes, con nuestro propio equipo y nuestro propio taller.",
      "Si quieres ver los materiales en persona, el showroom de Carabanchel está a unos 17 km. Si lo prefieres, vamos nosotros: tomamos medidas y plantilla en tu cocina, te llevamos el presupuesto cerrado y, una vez fabricada la pieza, la instalamos y retiramos la encimera antigua.",
      "En Parla trabajamos tanto en los pisos del centro como en las viviendas más nuevas de Parla Este, desde el cambio de una encimera sola hasta reformas completas de cocina y baño.",
    ],
    neighbourhoods: ["Parla Centro", "Parla Este"],
    projectMunicipalities: ["Parla"],
    faqs: [
      {
        question: "¿Ha cerrado La Reina de la Casa en Parla?",
        answer:
          "Cerramos la tienda de la calle Valladolid, pero no hemos dejado de trabajar en Parla. Nos trasladamos a C. de la Vía, 30, en Carabanchel, y desde ahí seguimos midiendo, fabricando e instalando encimeras y reformas en Parla.",
      },
      measureFaq("Parla"),
      showroomFaq("Parla"),
    ],
  },
  {
    slug: "getafe",
    name: "Getafe",
    seoTitle: "Encimeras de cocina en Getafe a medida | La Reina de la Casa",
    metaDescription:
      "Encimeras de porcelánico, cuarzo y granito en Getafe: medimos en tu casa, fabricamos en taller propio e instalamos. Showroom a unos 9 km. Presupuesto gratis.",
    heroTitle: "Encimeras y reformas de cocina en Getafe",
    heroDescription:
      "Medimos, fabricamos e instalamos tu encimera en Getafe. Nuestro showroom de Carabanchel está a unos 9 km, por si quieres ver las muestras antes de decidir.",
    distanceKm: 9,
    intro: [
      "Getafe está a unos 9 km de nuestro showroom de Carabanchel, y trabajamos en todos sus barrios: desde los pisos de Juan de la Cierva y Getafe Norte hasta las viviendas más recientes de El Bercial o Los Molinos.",
      "En las cocinas de obra nueva lo habitual es cambiar la encimera de serie por una de porcelánico o cuarzo compacto, más resistente al calor y a las manchas, sin tocar los muebles. En los pisos más antiguos suele compensar una reforma completa: redistribuir, cambiar muebles e instalaciones y rematar con una encimera a medida.",
      "En los dos casos el proceso es el mismo: visitamos la vivienda, tomamos plantilla, fabricamos en nuestro taller e instalamos con nuestro propio equipo, retirando la encimera antigua.",
    ],
    neighbourhoods: [
      "Centro",
      "Getafe Norte",
      "Juan de la Cierva",
      "Sector III",
      "El Bercial",
      "Los Molinos",
      "Perales del Río",
      "Las Margaritas",
    ],
    projectMunicipalities: ["Getafe"],
    faqs: [measureFaq("Getafe"), showroomFaq("Getafe")],
  },
  {
    slug: "leganes",
    name: "Leganés",
    seoTitle: "Encimeras y reformas de cocina en Leganés | La Reina de la Casa",
    metaDescription:
      "Encimeras a medida y reformas de cocina y baño en Leganés. Showroom a unos 8 km, en Carabanchel. Medición en tu casa e instalación propia. Presupuesto gratis.",
    heroTitle: "Encimeras y reformas de cocina en Leganés",
    heroDescription:
      "Desde nuestro showroom de Carabanchel, a unos 8 km, medimos, fabricamos e instalamos encimeras y reformas de cocina y baño en todo Leganés.",
    distanceKm: 8,
    intro: [
      "Leganés es uno de los municipios más cercanos a nuestro showroom: unos 8 km hasta C. de la Vía, 30. Trabajamos en todos sus barrios, desde Zarzaquemada y San Nicasio hasta Leganés Norte y Arroyo Culebro.",
      "Buena parte de las viviendas de Zarzaquemada y La Fortuna tienen cocinas alargadas con poco espacio de trabajo. En esos casos, una encimera bien plantillada, con el fregadero bajo encimera y los cortes hechos a medida, gana superficie útil sin necesidad de obra.",
      "Si tu idea es reformar la cocina o el baño completos, nos encargamos de todo con un único equipo y un presupuesto cerrado, para que no tengas que coordinar a varios gremios.",
    ],
    neighbourhoods: [
      "Zarzaquemada",
      "San Nicasio",
      "Leganés Norte",
      "El Carrascal",
      "La Fortuna",
      "Arroyo Culebro",
      "Centro",
      "Valdepelayo",
    ],
    projectMunicipalities: ["Leganés", "Leganes"],
    faqs: [measureFaq("Leganés"), showroomFaq("Leganés")],
  },
  {
    slug: "fuenlabrada",
    name: "Fuenlabrada",
    seoTitle: "Encimeras de cocina en Fuenlabrada | La Reina de la Casa",
    metaDescription:
      "Encimeras de porcelánico, cuarzo y granito y reformas de cocina en Fuenlabrada: medimos en tu casa, taller propio e instalación con equipo propio. Presupuesto gratis.",
    heroTitle: "Encimeras y reformas de cocina en Fuenlabrada",
    heroDescription:
      "Encimeras a medida y reformas de cocina y baño en Fuenlabrada, con medición en tu casa e instalación por nuestro propio equipo.",
    distanceKm: 13,
    intro: [
      "Fuenlabrada está a unos 13 km de nuestro showroom de Carabanchel. Trabajamos en todo el municipio: en los pisos del centro y El Arroyo, y en las urbanizaciones más nuevas de Loranca y Parque Miraflores.",
      "Si solo quieres renovar la encimera, la cambiamos sin tocar los muebles: tomamos plantilla, la fabricamos en nuestro taller y en el día de la instalación retiramos la antigua y dejamos la cocina lista para usar.",
      "Si buscas algo más completo, hacemos reformas integrales de cocina y baño con un único interlocutor, desde la demolición hasta el último remate.",
    ],
    neighbourhoods: ["Centro", "El Arroyo", "Loranca", "Parque Miraflores", "El Naranjo", "Vivero", "La Avanzada"],
    projectMunicipalities: ["Fuenlabrada"],
    faqs: [measureFaq("Fuenlabrada"), showroomFaq("Fuenlabrada")],
  },
  {
    slug: "alcorcon",
    name: "Alcorcón",
    seoTitle: "Encimeras y reformas de cocina en Alcorcón | La Reina de la Casa",
    metaDescription:
      "Encimeras a medida en porcelánico, cuarzo y granito y reformas de cocina en Alcorcón. Showroom a unos 10 km. Medimos e instalamos con equipo propio. Presupuesto gratis.",
    heroTitle: "Encimeras y reformas de cocina en Alcorcón",
    heroDescription:
      "Medimos, fabricamos e instalamos encimeras y reformamos cocinas y baños en Alcorcón. Nuestro showroom de Carabanchel está a unos 10 km.",
    distanceKm: 10,
    intro: [
      "Alcorcón está a unos 10 km de nuestro showroom de C. de la Vía, 30. Trabajamos en todo el municipio, desde Parque Lisboa y San José de Valderas hasta los edificios más nuevos del Ensanche Sur.",
      "En los pisos de los años 70 y 80 de Alcorcón a menudo la encimera original está gastada mientras los muebles aguantan bien. Cambiar solo la encimera por una de porcelánico o cuarzo compacto renueva la cocina por completo con una inversión mucho menor que una reforma.",
      "Cuando hace falta ir más allá, llevamos la reforma completa de cocina o baño con nuestro propio equipo y un presupuesto cerrado desde el principio.",
    ],
    neighbourhoods: [
      "Centro",
      "Parque Lisboa",
      "San José de Valderas",
      "Parque Oeste",
      "Ensanche Sur",
      "Campodón",
      "Parque de los Castillos",
    ],
    projectMunicipalities: ["Alcorcón", "Alcorcon"],
    faqs: [measureFaq("Alcorcón"), showroomFaq("Alcorcón")],
  },
];

export function getZoneBySlug(slug: string): ZoneContent | undefined {
  return zones.find((z) => z.slug === slug);
}
