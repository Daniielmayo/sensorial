# Landing SENSORIAL — "Un viaje por los sentidos"

Branch: `feat/landing-sensorial` · Delivery: `single-pr` · Checks: `npm run lint`, `npm run build`

## Specs

- **S1 — Stack.** Next.js App Router + TypeScript + Tailwind CSS; GSAP + ScrollTrigger with `@gsap/react` (`useGSAP`); Lenis smooth scroll with native fallback; Trrocchi (titles) and Arimo (body/labels) via `next/font/google`; `next/image` with placeholders `/public/botella-isabella.webp` and `/public/botella-jengibre.webp`.
- **S2 — Palette.** CSS variables: `--negro:#0E0B0A`, `--vino:#6A102F`, `--crema:#E8DDCC`, `--cobre:#BD612A`, `--oliva:#6C634C`, `--coral:#F26B5B`. 90% dark/cream; copper and wine as accents only; wine is never text on black; coral only inside the Jengibre chapter.
- **S3 — Type.** Titles Trocchi `clamp(2.4rem, 8vw, 6rem)`; body Arimo 16–18px; labels Arimo uppercase, light, `letter-spacing:.3em`, 11–12px.
- **S4 — Age gate.** Minimal modal on entry: "¿Eres mayor de edad?" with Sí / No; answer in `sessionStorage` inside `try/catch`; no `localStorage`; block page interaction while undecided.
- **S5 — Hero.** 100svh, black, node network drawn with `stroke-dashoffset`; logo on top; exact title "Cada copa es un viaje hacia tus sentidos."; short subtitle; scroll indicator; two bottles enter from below with slight tilt and elliptical shadow.
- **S6 — Manifesto.** Large sentence revealed word by word on scroll, exact text: "Hacemos vino artesanal con calidad, autenticidad, pasión y compromiso, para que cada momento con tu gente sea único."
- **S7 — Chapter I.** Pinned Isabella Tinto section, deep wine background + glow; bottle descends/rotates Y from -18° to +18°, scale 0.85→1.1; large copper numeral "01"; 4 scroll-synced cards: Vista, Aroma, Sabor, Maridaje; product copy left as `[completar]`.
- **S8 — Transition.** Background goes wine → warm black → dark coral/cream; bottle I exits upward.
- **S9 — Chapter II.** Pinned Jengibre Flor de Jamaica section, coral accents, opposite rotation +18°→-18°, numeral "02", bottle on the opposite desktop side; same 4 cards with `[completar]` content.
- **S10 — Pairing.** Both bottles together with 3 at-home pairing ideas marked `[completar]`.
- **S11 — Where to buy.** Primary WhatsApp CTA with `[completar]` link and exact copy "Distribuimos en Medellín, Antioquia y su área metropolitana."
- **S12 — Footer.** Logo, social links `[completar]`, visible legal line: "EL EXCESO DE ALCOHOL ES PERJUDICIAL PARA LA SALUD".
- **S13 — Fake 3D.** Bottle stage `perspective:1200px`, `preserve-3d`; layers back→front: node network (0.2x parallax), blurred floating cutouts desktop only (1.4x), bottle (rotationY, rotationX 4°→-4°, y, scale), elliptical floor shadow shrinking as the bottle rises, glass shine gradient with `mix-blend-mode:screen` moving over the bottle.
- **S14 — Scroll mechanics.** `gsap.registerPlugin(ScrollTrigger)`; `gsap.matchMedia()` for `max-width:767px`, `min-width:768px`, `prefers-reduced-motion`; chapter timeline `pin:true`, `scrub:0.6`, `start:'top top'`, `end:'+=200%'` mobile / `'+=300%'` desktop; slow inertia, no bounce; reduced motion = static, no pin/parallax.
- **S15 — Responsive.** Mobile-first; mobile bottle ≈65svh centered with text cards at the bottom over a dark gradient and no blurred floaters; desktop bottle one side, text the other; use `svh`, never `vh`; 44px minimum touch targets; no essential hover.
- **S16 — Perf/a11y.** WebP/AVIF, preload only on the hero image, lazy elsewhere; AA contrast; descriptive bottle `alt`; exactly one `h1`; visible focus; mobile Lighthouse performance target > 85.
- **S17 — No invented data.** No ABV, tasting notes, prices or awards; leave `[completar]` markers and list them for the client.
- **S18 — Code.** Clean, typed, Spanish comments.
- **S19 — Deliverables.** Folder structure, full code, install/run instructions, list of `[completar]` items.

## Specs — Extensión "editorial orgánico analógico" (S20–S31)

- **S20 — Kit compartido.** Componentes reutilizables: `Grano` (una sola instancia en el layout), `Rayos` (intensidad/ángulo/color), `WordmarkGigante` (Trocchi, parallax horizontal propio), `Microtexto` (11–12px, `letter-spacing: .2em`, anclado a esquinas), `FondoOrganico` (franja fotográfica fundida con degradado), `Pildora` + `CirculoFlecha` (borde 1px, misma forma y comportamiento), `Script` (cursiva, máximo una vez por sección) y `Destello` (estrella con pulso suave).
- **S21 — Regla transversal.** Toda sección lleva palabra gigante detrás, microtexto en al menos dos esquinas, rayos de luz y capa orgánica. El elemento principal se superpone parcialmente a la palabra gigante. El texto de lectura sobre la palabra gigante siempre lleva fondo con degradado y contraste AA.
- **S22 — Continuidad de color.** Cada sección declara `arriba`/`abajo` en `lib/estetica.ts`; el color inferior de una sección es exactamente el superior de la siguiente. Sin cortes entre secciones.
- **S23 — Ritmo.** Alternancia ruidosa/silenciosa: hero y capítulos ruidosos; manifiesto y contacto silenciosos; maridaje y footer medios.
- **S24 — Entradas unificadas.** Un solo tipo de revelado: máscara hacia arriba (`clip-path`) + fundido, 0.8–1.2s, ease suave, vía `[data-revelar]`.
- **S25 — Palabras gigantes.** Siempre Trocchi, siempre crema o cobre con opacidad variable, nunca blanco puro. En móvil se reducen o parten en dos líneas, nunca se eliminan.
- **S26 — Límite cromático.** Máximo tres acentos visibles a la vez (crema + cobre + un acento de capítulo).
- **S27 — Age gate editorial.** Pantalla completa vino→negro, grano, "SENSORIAL" difuminado detrás, dos píldoras Sí/No y microtexto "Solo para mayores de edad".
- **S28 — Hero.** Wordmark "SENSORIAL", botellas superpuestas, rayos, destello, script "el arte de cada copa", microtextos en las cuatro esquinas y navegación en píldora.
- **S29 — Manifiesto silencioso.** "SENTIR" a 0.06 detrás, red de nodos dibujándose entre las palabras, un solo microtexto.
- **S30 — Capítulos.** "ISABELLA" y "JENGIBRE" detrás de la botella, rayos del color del capítulo, flotantes en dos profundidades, tarjetas con borde de 1px y `backdrop-filter`. Transición con cambio de wordmark por máscara y script "ahora, algo distinto".
- **S31 — Cierre.** Maridaje con "MESA", tarjetas fotográficas con rotación ±2° que se enderezan al entrar; contacto con "SALUD"/"BRINDA", píldora grande + círculo flecha y cobertura en script; footer con "SENSORIAL" recortada a media altura y microtexto "Desde 2020 · Medellín, Colombia".
- **S32 — Rendimiento.** Si el muestreo de FPS en móvil baja de 50, se atenúan grano, rayos y flotantes vía `data-rendimiento="bajo"`. Movimiento reducido sigue desactivando pin y parallax.
- **S33 — Imágenes.** Usar las botellas reales de `public/bottle/bottle-isabella.webp` y `public/bottle/bottle-jamaica.webp` (584×2203 y 589×2110, alfa).

## Tasks

- [x] **T1 — Foundations** (inline) — tokens, fonts, metadata, layout, centralized content, placeholder assets. Commit: `bbbbf95`
- [x] **T2 — Shell & motion base** (inline) — GSAP setup, Lenis fallback, reveal hook, logo, node network, grain. Commit: `bbbbf95`
- [x] **T3 — Age gate** (inline) — client-only modal, sessionStorage with try/catch, focus trap, scroll lock. Commit: `ac51fc3`
- [x] **T4 — Hero + manifesto** (inline) — network draw, bottle entrance, word reveal, scroll cue. Commit: `ac51fc3`
- [x] **T5 — Reusable chapters + transition** (inline) — pinned 3D stage, crossfading cards, palette/rotation/side props, transition. Commit: `ac51fc3`
- [x] **T6 — Pairing, contact, footer** (inline) — final sections, legal line, placeholders list. Commit: `ac51fc3`
- [x] **T7 — Verification** — lint, typecheck, build, runtime smoke on mobile/desktop/reduced motion. Commit: `ac51fc3`
- [x] **T8 — Documentation** — README with structure, commands and the `[completar]` list. Commit: docs (README + este documento)
- [x] **T9 — Kit editorial** — Grano, Rayos, WordmarkGigante, Microtexto, FondoOrganico, Pildora, CirculoFlecha, Script, Destello, tokens de fondo y revelado unificado. Commit: `b99a5ff`
- [x] **T10 — Age gate editorial** — pantalla completa con wordmark difuminado y píldoras; microtexto derecho acortado a "Medellín" en móvil para no chocar con la esquina izquierda. Commit: `b99a5ff`
- [x] **T11 — Hero** — wordmark, rayos, destello, script, cuatro microtextos, navegación en píldora. Commit: `b99a5ff`
- [x] **T12 — Manifiesto silencioso** — SENTIR 0.06, red dibujándose, un microtexto. Commit: `b99a5ff`
- [x] **T13 — Capítulos** — wordmark detrás, rayos, flotantes en dos profundidades, tarjetas translúcidas; tarjetas del capítulo re-secuenciadas para que no se superpongan. Commit: `b99a5ff`
- [x] **T14 — Transición** — cambio de wordmark por máscara, vino→coral apagado, script; pasa de sticky a `pin` propio sobre 100svh. Commit: `b99a5ff`
- [x] **T15 — Maridaje** — MESA, tarjetas con imagen orgánica, rotación ±2° que se endereza (ángulo inicial puesto por GSAP). Commit: `b99a5ff`
- [x] **T16 — Contacto y footer** — BRINDA, píldora grande, script de cobertura, wordmark recortada; píldora de una sola línea en móvil. Commit: `b99a5ff`
- [x] **T17 — Rendimiento y verificación** — atenuación <50fps, lint, tsc, build, smoke móvil/desktop/reducido, recorrido visual completo. Commit: `b99a5ff`

## Log

### L1 — User request (verbatim)

Actúa como un diseñador creativo y desarrollador frontend senior especializado en landing pages premium con animación por scroll.

# OBJETIVO
Construir la landing page de SENSORIAL, una marca colombiana de vino artesanal (Medellín, desde 2020). Es una página de storytelling con estética luxury y premium, pensada primero para móvil y luego para desktop. Presenta dos vinos (Isabella Tinto y Jengibre Flor de Jamaica). Cada botella baja con el scroll con efecto 3D falso: la botella es una imagen plana (PNG/WebP con fondo transparente) animada con perspectiva, inclinación, escala, parallax y brillo de vidrio. No uses Three.js ni modelos 3D.

# STACK
- Next.js (App Router) + TypeScript + Tailwind CSS
- GSAP + ScrollTrigger con @gsap/react (useGSAP) para toda la animación
- Lenis para scroll suave (opcional, con fallback)
- Fuentes con next/font/google: Trocchi (títulos) y Arimo (cuerpo y etiquetas)
- Imágenes con next/image. Marcadores de posición: /public/botella-isabella.webp y /public/botella-jengibre.webp (frente, botella completa, fondo transparente)

# IDENTIDAD DE MARCA
Concepto: "Un viaje por los sentidos". El logo es un cerebro con una botella dentro; simboliza que todos los sentidos se unen en el cerebro. Las botellas de Isabella llevan grabada una red de nodos conectados, que se reutiliza como motivo gráfico.

Paleta (definir como variables CSS):
- --negro: #0E0B0A (fondo base)
- --vino: #6A102F (resplandores, superficies, botones; no usar como color de texto sobre negro)
- --crema: #E8DDCC (texto y títulos)
- --cobre: #BD612A (líneas finas de 1px, números de capítulo, hover)
- --oliva: #6C634C (detalles sutiles)
- --coral: #F26B5B (solo en el capítulo del Jengibre)
Proporción: 90% oscuro y crema, cobre y vino solo como acentos.

Tipografía:
- Títulos: Trocchi, tamaño clamp(2.4rem, 8vw, 6rem)
- Cuerpo: Arimo 16 a 18px
- Etiquetas: Arimo en mayúsculas, peso ligero, letter-spacing 0.3em, 11 a 12px (imita el wordmark SENSORIAL)

Tono de voz del texto: amigable, informal e inclusivo (tuteo), cálido y cercano, sin pretensión. El lujo está en lo visual, no en un lenguaje distante.

# ESTRUCTURA (una sola página)
0. Verificación de mayoría de edad: modal minimalista al entrar ("¿Eres mayor de edad?") con opciones Sí / No. Guarda la respuesta en sessionStorage con try/catch.
1. HERO (100svh): fondo negro con la red de nodos en SVG que se dibuja con stroke-dashoffset. Logo arriba. Título: "Cada copa es un viaje hacia tus sentidos." Subtítulo breve. Indicador de scroll. Las dos botellas entran desde abajo con leve inclinación y sombra elíptica.
2. MANIFIESTO: frase grande que se revela palabra por palabra con el scroll: "Hacemos vino artesanal con calidad, autenticidad, pasión y compromiso, para que cada momento con tu gente sea único."
3. CAPÍTULO I, ISABELLA TINTO (sección con pin): fondo vino profundo con resplandor. La botella baja y rota entre -18° y +18° en Y, con escala 0.85 a 1.1. Numeral grande "01" en Trocchi color cobre. Entre 3 y 4 tarjetas sincronizadas con el scroll: Vista, Aroma, Sabor, Maridaje. Contenido: [completar con datos reales; no inventar].
4. TRANSICIÓN: el fondo pasa de vino a negro cálido y luego a un tono coral/crema oscuro; la botella 1 sale hacia arriba.
5. CAPÍTULO II, JENGIBRE FLOR DE JAMAICA (sección con pin): misma mecánica con paleta coral, inclinación opuesta (de +18° a -18°) y botella en el lado contrario en desktop. Numeral "02". Tarjetas: Vista, Aroma, Sabor, Maridaje. Contenido: [completar].
6. MARIDAJE EN CASA: ambas botellas juntas con 3 ideas de maridaje con alimentos que se tienen en casa. Contenido: [completar].
7. DÓNDE CONSEGUIRLOS: CTA principal (botón a WhatsApp, enlace [completar]) y texto "Distribuimos en Medellín, Antioquia y su área metropolitana."
8. FOOTER: logo, redes [completar], y la leyenda legal visible: "EL EXCESO DE ALCOHOL ES PERJUDICIAL PARA LA SALUD".

# ANIMACIÓN: EFECTO 3D FALSO
Contenedor de la botella con perspective: 1200px y transform-style: preserve-3d. Capas, de atrás hacia adelante:
1. Red de nodos SVG de fondo (parallax lento, 0.2x).
2. Elementos flotantes decorativos (uvas, flor de jamaica, jengibre) en PNG recortado y desenfocados (parallax rápido, 1.4x). Solo en desktop.
3. Botella con rotationY, rotationX (de 4° a -4°), y, scale.
4. Sombra elíptica en el piso que se reduce cuando la botella sube.
5. Brillo de vidrio: degradado diagonal con mix-blend-mode: screen que se desplaza sobre la botella con el scroll.

Implementación:
- gsap.registerPlugin(ScrollTrigger) y gsap.matchMedia() con condiciones móvil (max-width: 767px), desktop (min-width: 768px) y prefers-reduced-motion.
- Cada capítulo usa un timeline con scrollTrigger { pin: true, scrub: 0.6, start: 'top top' }; end: '+=200%' en móvil y '+=300%' en desktop.
- Animar solo transform y opacity; usar will-change: transform solo durante la animación.
- Easing lento y con inercia; sin rebotes.
- Con prefers-reduced-motion: versión estática, sin pin ni parallax.

# RESPONSIVE (mobile-first)
- Móvil: botella centrada de ~65svh de alto; tarjetas de texto en la parte inferior sobre un degradado oscuro; sin flotantes desenfocados.
- Desktop (≥768px): botella a un lado y texto en la columna opuesta; flotantes y brillo de vidrio completos.
- Usar svh en lugar de vh. No depender de hover para nada esencial. Áreas táctiles de al menos 44px.

# DETALLES DE LUJO
- Mucho espacio vacío, una sola idea por pantalla.
- Líneas de 1px en cobre; nunca bordes gruesos.
- Botones: fondo vino, texto crema, borde cobre fino, transición suave al hover.
- Textura de grano muy sutil sobre el fondo (opcional, <4% de opacidad).

# RENDIMIENTO Y ACCESIBILIDAD
- WebP/AVIF, priority solo en la imagen del hero, lazy loading en el resto.
- Contraste mínimo AA en textos. alt descriptivo en cada botella. Jerarquía de headings correcta (un solo h1).
- Foco visible en elementos interactivos.
- Lighthouse móvil objetivo: mayor a 85 en rendimiento.

# ENTREGABLES
1. Estructura de carpetas del proyecto.
2. Código completo: layout.tsx, page.tsx, componentes por sección (Hero, Manifiesto, CapituloBotella reutilizable, Maridaje, Contacto, Footer, VerificacionEdad), hook de animaciones y estilos globales con las variables CSS.
3. El componente CapituloBotella debe ser reutilizable con props: imagen, numeral, título, paleta, sentido de rotación, lado en desktop y lista de tarjetas.
4. Instrucciones para instalar dependencias y correr el proyecto.
5. Lista de los contenidos marcados [completar] que debo conseguir del cliente.

# RESTRICCIONES
- No inventar datos del producto (grado alcohólico, notas de cata, precios, premios). Dejar marcadores [completar].
- No usar localStorage para estado esencial; sessionStorage solo con try/catch.
- Mantener el código limpio, tipado y comentado en español.

### L2 — Implementation decisions

- Next.js 16.5.1: `priority` is deprecated; hero uses `preload` + `fetchPriority="high"` (verified in bundled docs).
- Next.js 16 defaults image qualities to `[75]`; no custom quality is passed.
- Placeholder bottles and floaters were generated locally with Sharp from SVG, transparent background, and committed under `public/`. They are stand-ins for the final photography.
- `Transicion` animates stacked background layers with opacity only (wine → warm black → dark coral) to honor "transform and opacity only".
- Mobile chapter layout overlays the card panel at the bottom of the viewport; desktop uses a two-column split with the bottle side configurable.
- All client copy that depends on missing client data uses `[completar]` markers.

### L3 — Verification evidence

- `npm run lint` → pass, 0 problems (the age gate reads `sessionStorage` through `useSyncExternalStore` instead of a `setState` inside an effect).
- `npx tsc --noEmit` → pass.
- `npm run build` → pass; route `/` prerendered as static. The only build blocker was `new Date()` in the footer, replaced with a static copyright line.
- Runtime smoke (Playwright + Chrome, production build, `next start -p 3100`):
  - Mobile 390×844 and desktop 1440×900: no console errors, no horizontal overflow, exactly one `h1`.
  - Age gate: appears on a fresh session, stores `si`, stays hidden after reload, `No` shows the decline message and "Corregir respuesta" restores the question; the document scroll is locked while undecided and released afterwards.
  - Keyboard: first Tab lands on "Saltar al contenido"; closing the gate returns focus to the start of the document.
  - Reduced motion (`prefers-reduced-motion: reduce`): document height 6493px vs 10460px animated, so no pin or parallax; sections render statically.
  - Visual review of every section at multiple scroll positions on both breakpoints.

### L4 — Bugs found during verification and how they were fixed

- `position: sticky` did not stick inside the transition because the section used `overflow-hidden`; switched to `overflow-clip`, which clips without creating a scroll container.
- `gsap.matchMedia()` only runs a callback when at least one condition matches. `Transicion` declared only `reducido` and `Hero` declared `movil` + `reducido`, so the transition never animated and the hero never animated on desktop. Both now declare mutually exclusive conditions plus `reducido`.
- The age gate was rendered on the server with the undecided state, then removed during hydration on a repeat visit, leaving the browser's focus starting point inside the removed modal (the first Tab jumped to the WhatsApp CTA). The gate now mounts only on the client through `useSyncExternalStore`.
- The transition timeline ended exactly when the sticky element released, so the coral screen with "Dos vinos. Un mismo viaje." was never readable; the layers and text were re-timed to finish at ~0.6 and the coral tone warmed to `#3f1712`.
- The glass-shine mask (`maskImage: url(botella-*.webp)`) appeared to 404 only because a verification server had been started with the wrong working directory; restarted with the project as cwd, the raw assets and `/_next/image` both return 200.
- Bottle start offsets were reduced (mobile 5→-4, desktop 4→-5) so the base no longer clips at the first frame of each chapter.

### L5 — Extensión editorial (verbatim)

# EXTENSIÓN: LA ESTÉTICA "EDITORIAL ORGÁNICO ANALÓGICO" EN TODAS LAS SECCIONES
Ninguna sección puede verse como una plantilla genérica. Cada una, sin excepción, debe usar el mismo kit de piezas visuales. Crea estas piezas como componentes reutilizables y úsalas en todas las secciones.

## KIT DE PIEZAS (componentes compartidos)
1. <Grano />: overlay de película global, fijo sobre toda la página (una sola instancia en el layout).
2. <Rayos />: bandas de luz diagonales con props de intensidad, ángulo y color. Cada sección los usa con valores distintos.
3. <WordmarkGigante texto="..." />: texto enorme en Trocchi que queda DETRÁS del contenido principal y se mueve con parallax horizontal propio. Cada sección tiene su propia palabra gigante.
4. <Microtexto />: etiquetas pequeñas en mayúsculas (Arimo, 11 a 12px, letter-spacing 0.2em) ancladas a las esquinas de cada sección.
5. <FondoOrganico />: franja o capa de fotografía orgánica (uvas, eucalipto, flor de jamaica, jengibre) integrada con degradado, con la tonalidad de la sección.
6. <Pildora /> y <CirculoFlecha />: botones de borde fino de 1px, siempre con la misma forma y comportamiento.
7. <Script />: acento en cursiva, máximo una vez por sección.
8. <Destello />: pequeño brillo en forma de estrella sobre el vidrio o un elemento clave, con pulso suave.

## REGLAS TRANSVERSALES
- Cada sección tiene: una palabra gigante detrás, un microtexto en al menos dos esquinas, rayos de luz y una capa orgánica. Sin excepciones.
- El elemento principal de cada sección (botella, tarjeta, imagen) debe SUPERPONERSE parcialmente a la palabra gigante, para mantener la profundidad.
- El texto de lectura nunca se coloca encima de la palabra gigante sin un fondo con degradado que lo proteja. Contraste AA obligatorio.
- Cada sección tiene su propio gradiente de fondo (de la paleta de marca), pero las transiciones entre secciones son continuas, sin cortes bruscos: el color de la base de una sección es el de la parte superior de la siguiente.
- El ritmo de intensidad alterna: secciones "ruidosas" (con muchos efectos) y secciones "silenciosas" (aire, poco movimiento). No todas las secciones pueden tener la misma densidad.
- Las animaciones de entrada son siempre del mismo tipo: revelado con máscara hacia arriba y fundido, 0.8 a 1.2s, ease suave. Sin variar de estilo entre secciones.

## APLICACIÓN POR SECCIÓN
0. VERIFICACIÓN DE EDAD: pantalla completa con el gradiente vino a negro, grano visible, palabra gigante "SENSORIAL" difuminada detrás, dos píldoras (Sí / No) y microtexto "Solo para mayores de edad". Es la primera impresión: debe verse editorial, no como un modal genérico.
1. HERO: wordmark "SENSORIAL" gigante, botellas superpuestas, rayos, destello en el vidrio, script "el arte de cada copa", microtextos en las 4 esquinas, navegación en píldora.
2. MANIFIESTO (silenciosa): fondo negro cálido, poco movimiento. Palabra gigante "SENTIR" muy tenue (opacidad 0.06) detrás de la frase. Red de nodos SVG dibujándose entre las palabras. Un solo microtexto en una esquina.
3. CAPÍTULO I, ISABELLA (ruidosa): palabra gigante "ISABELLA" detrás de la botella, fondo vino con halo cálido, rayos cobre, uvas flotantes con desenfoque en dos profundidades, numeral "01", microtextos con el nombre del vino y la sección. Tarjetas de notas con borde de 1px y fondo translúcido (backdrop-filter: blur) sobre el fondo.
4. TRANSICIÓN: el wordmark cambia de palabra con efecto de máscara, el fondo vira de vino a coral apagado y los rayos cambian de color. Script: "ahora, algo distinto".
5. CAPÍTULO II, JENGIBRE (ruidosa): igual que el capítulo I con paleta coral, flor de jamaica y jengibre como elementos flotantes, palabra gigante "JENGIBRE", numeral "02", botella en el lado opuesto.
6. MARIDAJE EN CASA (media): palabra gigante "MESA" detrás; las ideas de maridaje se muestran como tarjetas con fotografía orgánica de cada alimento, borde fino y ligera rotación (±2°) que se endereza al entrar en pantalla. Ambas botellas aparecen juntas y pequeñas a un lado.
7. DÓNDE CONSEGUIRLOS (silenciosa): palabra gigante "SALUD" o "BRINDA" detrás del CTA. Una Píldora grande hacia WhatsApp con CirculoFlecha. Texto de cobertura (Medellín, Antioquia y área metropolitana) en Script más microtextos de esquina.
8. FOOTER: logo, enlaces y la leyenda legal. Mantiene el grano y un degradado a negro. La palabra gigante "SENSORIAL" aparece muy recortada en la parte inferior (solo se ve la mitad superior de las letras) como sello final. Microtexto: "Desde 2020 · Medellín, Colombia".

## COHERENCIA Y LÍMITES
- Máximo tres colores de acento visibles al mismo tiempo en pantalla.
- Las palabras gigantes son siempre Trocchi, siempre en crema o cobre (con opacidad variable), nunca en blanco puro.
- Los efectos de grano, rayos y flotantes se atenúan en móvil si el rendimiento baja de 50 fps.
- En móvil, las palabras gigantes se reducen o se parten en dos líneas, pero nunca se eliminan: son parte de la identidad.
- Revisión final: recorre la página de arriba abajo y comprueba que cada sección contiene el kit completo y que ninguna parezca de otra web. utiliza las imagenes dentro de public/bottle

### L6 — Nota de assets

Al limpiar el árbol antes de commitear borré `public/bottle/` por estar sin trackear y sin referencias; las dos imágenes eran del cliente y se recuperaron desde `~/Documents/vinos/public/images/` (`bottle-isabella.webp` 584×2203 y `bottle-jamaica.webp` 589×2110, con alfa). A partir de esta extensión son las únicas botellas que usa la página.

### L7 — Extensión: verificación y ajustes

Assets: `80f62aa`. Código de la extensión: `b99a5ff`.

- `npx tsc --noEmit` → pass. `npm run lint` → pass (0 problemas). `npm run build` → pass; `/` estática.
- Recorrido con Playwright + Chrome sobre el build de producción (`next start -p 3100`), 390×844 y 1440×900: sin errores de consola, sin overflow horizontal, un solo `h1`, imágenes sin romper.
- Kit presente en toda sección (palabra gigante, ≥2 microtextos, rayos). Footer mantiene 2 microtextos + wordmark SENSORIAL recortada y la leyenda legal.
- Continuidad de color sin cortes: se enmascaran halo y rayos en sus bordes verticales y los paneles de lectura pasan de degradado lineal a radial para no dejar cortes duros.
- Age gate: sin solape de microtextos en 390px (separación medida −72.8px, antes se tocaban); persiste vía `sessionStorage` tras recargar; al aceptar el foco pasa a `#contenido`; primer Tab = "Saltar al contenido".
- Movimiento reducido (`prefers-reduced-motion: reduce`): altura 7342px vs 11393px animada, 0 `.pin-spacer`, tarjetas de maridaje sin rotación (matriz identidad); todas las secciones siguen presentes con su kit.
- Ajustes incluidos en el código: transición a `pin` propio de 100svh (el `overflow-hidden` rompía el `sticky`), tarjetas de capítulo re-secuenciadas sin crossfade superpuesto, degradado radial `panel-lectura`, `panel-movil` más opaco, píldora de contacto en una línea en móvil, microtexto de footer acortado en móvil.
- Atribución de grano: `.grano-local` añadido para superficies por encima del overlay global (age gate).
- Pendiente del cliente: número de WhatsApp, redes, horarios/puntos de venta, notas de cata y fotografía final de alimentos (marcadas `[completar]`).
