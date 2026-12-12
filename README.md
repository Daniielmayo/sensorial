# SENSORIAL — Landing "Un viaje por los sentidos"

Landing de storytelling para SENSORIAL, vino artesanal de Medellín (desde 2020).
Construida con Next.js (App Router), TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger
y Lenis, con estética premium y animación por scroll mobile-first.

## Requisitos

- Node.js 20.9 o superior
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

```bash
npm run lint    # ESLint
npm run build   # build de producción
npm run start   # sirve el build
```

## Estructura

```text
app/
  layout.tsx                 Fuentes, metadata, grano y scroll suave
  page.tsx                   Ensamblaje de la página
  globals.css                Variables CSS, tipografía, botones, grano
components/
  VerificacionEdad.tsx       Modal de mayoría de edad (sessionStorage)
  Hero.tsx                   100svh, red de nodos y botellas
  Manifiesto.tsx             Revelado palabra por palabra
  CapituloBotella.tsx        Capítulo reutilizable con pin y 3D falso
  Transicion.tsx             Paso de vino a negro y coral
  Maridaje.tsx               Las dos botellas + 3 ideas
  Contacto.tsx               CTA de WhatsApp y distribución
  Footer.tsx                 Marca, redes y leyenda legal
  Logo.tsx                   Cerebro con botella
  RedNodos.tsx               Motivo gráfico de nodos
  ScrollSuave.tsx            Inicializa Lenis
hooks/
  useScrollSuave.ts          Lenis + ScrollTrigger con fallback nativo
  useAnimaciones.ts          Hook de revelado al scroll
lib/
  gsap.ts                    Registro único de plugins
  contenido.ts               Todo el texto y los [completar]
  cn.ts                      Utilidad de clases
public/
  botella-isabella.webp      Placeholder generado (reemplazar)
  botella-jengibre.webp      Placeholder generado (reemplazar)
  flotante-uvas.png          Decorativo de desktop (reemplazar)
  flotante-jamaica.png       Decorativo de desktop (reemplazar)
  flotante-jengibre.png      Decorativo de desktop (reemplazar)
```

## Cómo funciona la animación

- `gsap.matchMedia()` separa móvil (`max-width: 767px`), desktop (`min-width: 768px`)
  y `prefers-reduced-motion`. Con movimiento reducido no hay pin, parallax ni entrada animada.
- Cada capítulo fija la sección con `pin: true`, `scrub: 0.6`, `start: "top top"` y
  `end: "+=200%"` en móvil o `"+=300%"` en desktop.
- Solo se animan `transform` y `opacity`. `will-change: transform` se activa mientras
  el ScrollTrigger está activo y se retira al salir.
- El efecto 3D es falso: una imagen plana en un contenedor con `perspective: 1200px` y
  cinco capas (red, flotantes, botella, sombra y brillo de vidrio enmascarado).
- La transición cambia de color con capas de opacidad, no animando `background-color`.
- Lenis se desactiva con movimiento reducido y si falla se usa el scroll nativo.

## Imágenes

Los archivos actuales son marcadores de posición generados con Sharp a partir de SVG.
Reemplázalos manteniendo el mismo nombre y, preferiblemente, la misma proporción
(800 × 2000 px, fondo transparente, WebP o AVIF):

- `public/botella-isabella.webp`
- `public/botella-jengibre.webp`

Los flotantes decorativos pueden quedarse como PNG con transparencia o sustituirse por
fotografía recortada. Solo se muestran en desktop.

## Contenido pendiente del cliente (`[completar]`)

1. **Isabella Tinto — Vista:** color, limpieza y cuerpo en copa.
2. **Isabella Tinto — Aroma:** aromas principales.
3. **Isabella Tinto — Sabor:** notas, textura y final en boca.
4. **Isabella Tinto — Maridaje:** alimentos o preparaciones recomendadas.
5. **Jengibre Flor de Jamaica — Vista:** color, limpieza y cuerpo en copa.
6. **Jengibre Flor de Jamaica — Aroma:** aromas principales.
7. **Jengibre Flor de Jamaica — Sabor:** notas, textura y final en boca.
8. **Jengibre Flor de Jamaica — Maridaje:** alimentos o preparaciones recomendadas.
9. **Maridaje en casa — idea 01:** título y explicación.
10. **Maridaje en casa — idea 02:** título y explicación.
11. **Maridaje en casa — idea 03:** título y explicación.
12. **WhatsApp:** enlace real en `lib/contenido.ts` (`MARCA.whatsapp`).
13. **Redes sociales:** nombres y URLs en `REDES` (`lib/contenido.ts`).
14. **Horarios y puntos de venta:** texto en `components/Contacto.tsx`.
15. **Fotografía final** de ambas botellas y de los flotantes decorativos.

No se incluyeron grado alcohólico, precios, premios ni notas de cata inventadas.
Cuando lleguen los datos reales, edita únicamente `lib/contenido.ts` para los capítulos,
maridajes y enlaces.

## Accesibilidad y rendimiento

- Un solo `h1`; capítulos y secciones con `h2` y tarjetas con `h3`.
- Foco visible global y áreas táctiles de al menos 44–52 px.
- Modal de edad con foco atrapado, `aria-modal` y bloqueo de scroll.
- Imágenes con `alt` descriptivo; decorativas con `alt=""` y `aria-hidden`.
- La botella del hero usa `preload` + `fetchPriority="high"`; el resto carga diferido.
- Formatos AVIF/WebP configurados en `next.config.ts`.
- Los textos cumplen contraste AA sobre el fondo oscuro.
