# Google Ads y SEO — estado y plan (2026-11-27)

## 1. Qué está hecho

| Área | Acción | Estado |
|---|---|---|
| Search Console | Diagnóstico: 5.199 URLs sin indexar vs 89 indexadas; >4.000 eran spam de casinos del WordPress hackeado. Sin acción manual ni problemas de seguridad. | Hecho |
| Web | `proxy.ts`: 410 Gone para el spam y las URLs de WordPress (`?p=`, `wp-*`...). | En producción (commit 6ba9e94) |
| Web | H1 de la home con palabra clave, FAQ + JSON-LD `FAQPage` en servicios, enlaces a materiales, bloque de zonas, `sameAs` en LocalBusiness. | En producción |
| Search Console | Indexación solicitada para la home y los 4 servicios (3 de ellos estaban "Descubierta: actualmente sin indexar"). | Hecho |
| GA4 | Vinculado con Search Console (flujo LRC-WEB) y con Google Ads (220-898-8686, publicidad personalizada y acceso desde Ads activados). | Hecho |
| Google Ads | 4 conversiones importadas de GA4: `lead_form_submit` (Solicitar presupuesto), `whatsapp_click`, `phone_click`, `email_click` (Contacto). | Hecho |
| Perfil de Empresa | Ficha de Usera: nombre, descripción, categorías, 10 servicios, 20 zonas, web con UTM, redes, fotos, teléfono principal 602 02 34 56 (+622 55 31 09) y horario L–S 8–14 y 16–20 igual que la web. Fusión de duplicados pedida al soporte de Google. | Hecho, pendiente de revisión de Google |

### Sesión 2 (mismo día)

| Área | Acción | Estado |
|---|---|---|
| Medición | **Bug crítico**: ninguna conversión llegaba a GA4. La única etiqueta de evento de GTM estaba en pausa, con nombre fijo y activada solo en vistas de página. Nueva etiqueta "GA4 - Conversiones (eventos del dataLayer)" con `{{Event}}` + parámetro `source`, activador por evento personalizado (regex de las 5 conversiones). Versión 4 de GTM publicada y verificada en producción (`en=map_click`, respuesta 204). | Hecho |
| Web | Títulos con palabra clave + "en Madrid" (≤ 60 caracteres), FAQ + FAQPage en materiales, enlaces entre materiales, `llms.txt`, "Cómo llegar" con `map_click`, `hasMap`, corrección de Dekton (no es cuarzo). | En producción |
| Rendimiento | Imagen LCP del Hero: `loading="eager"` + `fetchPriority="high"` + calidad 60 (`images.qualities`). PageSpeed escritorio 100; móvil 75–79 (LCP de laboratorio alto con 4G simulado). | En producción |
| Accesibilidad | `accent-600` oscurecido a #876739 para cumplir AA. Queda el botón principal (blanco sobre taupe del logo, 3,0:1). | Parcial |

Pendientes de esta sesión:
- Marcar `map_click` como evento clave en GA4 cuando aparezca en "Eventos recientes" (unas horas).
- Decidir el contraste del botón principal: texto oscuro sobre el taupe (5,4:1) o un taupe más oscuro (#876F63, 4,7:1).
- Valorar no cargar la foto del Hero en móvil (usar el degradado) si el LCP móvil sigue alto con datos reales.

## 2. Bloqueos que solo puede resolver el cliente

- **Verificación de anunciante de Google Ads**: la cuenta está en pausa porque venció el plazo. Ads → banner rojo "Solucionar". Pide documentación de la empresa y/o del titular. No la puede subir un tercero.
- **Presupuesto**: decidido "solo preparar". No activar nada sin una cifra diaria confirmada.

## 3. Campaña de Búsqueda propuesta (cargar cuando la cuenta esté verificada, en pausa)

- **Tipo**: Búsqueda (no Performance Max todavía: con 0 conversiones históricas no tiene datos para optimizar).
- **Objetivo**: Clientes potenciales; conversiones principales `lead_form_submit`, `whatsapp_click`, `phone_click`.
- **Puja**: empezar con "Maximizar clics" con CPC máximo 1,50 € las 2–3 primeras semanas; pasar a "Maximizar conversiones" cuando haya ≥15 conversiones en 30 días.
- **Ubicación**: Comunidad de Madrid, opción "Presencia: personas que están o están habitualmente en tus ubicaciones" (no "interés").
- **Idioma**: español. **Redes**: solo Búsqueda (desactivar Display y partners).
- **Horario de anuncios**: todos los días; ajustar tras 2 semanas con datos.
- **Página de destino**: cada grupo a su página de servicio con UTM automático (auto-tagging activo).

### Grupos de anuncios y palabras clave (concordancia de frase y exacta)

| Grupo | Página | Palabras clave |
|---|---|---|
| Encimeras | /servicios/encimeras-de-cocina | "encimeras de cocina madrid", [encimeras madrid], "encimera a medida", "cambiar encimera cocina", "instalación encimera cocina", "encimeras porcelanico madrid", "encimera cuarzo compacto", "encimeras granito madrid" |
| Reforma cocina | /servicios/reformas-de-cocina | "reforma cocina madrid", "reformas de cocinas", "presupuesto reforma cocina", "muebles de cocina a medida madrid" |
| Reforma baño | /servicios/reformas-de-bano | "reforma baño madrid", "reformas de baños", "cambiar bañera por plato de ducha", "presupuesto reforma baño" |
| Reforma integral | /servicios/reformas-integrales | "reforma integral piso madrid", "reformas integrales madrid", "reforma local comercial madrid" |

### Palabras clave negativas (nivel campaña)

gratis, segunda mano, ikea, leroy merlin, bricomart, brico depot, obramat, curso, trabajo, empleo, oferta de empleo, bricolaje, diy, como hacer, plantilla, pdf, dibujo, minecraft, juego, casino, alquiler, barcelona, valencia, sevilla, precio m2 granito (informativa), limpiar, manchas, pegamento, silicona

### Anuncios adaptables (RSA) — un anuncio por grupo, ejemplo para Encimeras

Títulos (máx. 30 caracteres):
1. Encimeras a Medida en Madrid
2. Porcelánico, Cuarzo y Granito
3. Fabricación en Taller Propio
4. Instalación por Equipo Propio
5. Presupuesto Cerrado Gratis
6. Visita y Plantillado en Casa
7. Showroom en Carabanchel
8. Retiramos tu Encimera Antigua
9. La Reina de la Casa
10. Cambia Solo la Encimera

Descripciones (máx. 90 caracteres):
1. Medimos en tu casa, fabricamos en nuestro taller e instalamos con nuestro propio equipo.
2. Porcelánico, cuarzo compacto o granito. Ven a ver muestras a nuestro showroom en Madrid.
3. Pide presupuesto cerrado sin compromiso. Trabajamos en toda la Comunidad de Madrid.

Solo afirmar lo que dice la web: no añadir precios, plazos ni años de garantía sin confirmarlos.

### Recursos (extensiones)

- Llamada: 602 02 34 56 (con informe de llamadas).
- Ubicación: vincular el Perfil de Empresa (ficha de Usera) desde Ads → Recursos → Ubicación.
- Enlaces de sitio: Encimeras, Reforma de cocina, Reforma de baño, Proyectos, Contacto.
- Textos destacados: "Fabricación propia", "Presupuesto cerrado", "Showroom en Madrid", "Equipo propio".
- Fragmentos: Tipos → Porcelánico, Cuarzo compacto, Granito.

## 4. Siguientes pasos de SEO

1. Revisar en Search Console dentro de 1–2 semanas que bajan las URLs de spam (410) y que los 4 servicios pasan a "Indexada".
2. Proyectos reales en Sanity (marcar `featured`): sin ellos la home pierde la sección de proyectos y la web tiene poco contenido.
3. Pedir reseñas a clientes recientes con el enlace de reseñas de la ficha (Perfil de Empresa → "Pedir una reseña").
4. Publicaciones semanales en el Perfil de Empresa (trabajos terminados con foto).
5. Más adelante: páginas por municipio solo si hay proyectos reales en ellos (evitar páginas puerta).
