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

## Tasks

- [x] **T1 — Foundations** (inline) — tokens, fonts, metadata, layout, centralized content, placeholder assets. Commit: `bbbbf95`
- [x] **T2 — Shell & motion base** (inline) — GSAP setup, Lenis fallback, reveal hook, logo, node network, grain. Commit: `bbbbf95`
- [x] **T3 — Age gate** (inline) — client-only modal, sessionStorage with try/catch, focus trap, scroll lock. Commit: `ac51fc3`
- [x] **T4 — Hero + manifesto** (inline) — network draw, bottle entrance, word reveal, scroll cue. Commit: `ac51fc3`
- [x] **T5 — Reusable chapters + transition** (inline) — pinned 3D stage, crossfading cards, palette/rotation/side props, transition. Commit: `ac51fc3`
- [x] **T6 — Pairing, contact, footer** (inline) — final sections, legal line, placeholders list. Commit: `ac51fc3`
- [x] **T7 — Verification** — lint, typecheck, build, runtime smoke on mobile/desktop/reduced motion. Commit: `ac51fc3`
- [x] **T8 — Documentation** — README with structure, commands and the `[completar]` list. Commit: docs (README + este documento)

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
