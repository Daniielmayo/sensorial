"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { useRef } from "react";

import { cn } from "@/lib/cn";
import type { Flotante, TarjetaSentido } from "@/lib/contenido";
import { FONDOS, type Fondo } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { FondoOrganico } from "./kit/FondoOrganico";
import { FondoSeccion } from "./kit/FondoSeccion";
import { Microtexto } from "./kit/Microtexto";
import { Rayos } from "./kit/Rayos";
import { WordmarkGigante } from "./kit/WordmarkGigante";
import { RedNodos } from "./RedNodos";

const FONDO_POR_PALETA = {
  vino: FONDOS.isabella,
  coral: FONDOS.jengibre,
} as const;

const ORGANICO_POR_PALETA = {
  vino: { src: "/flotante-uvas.png", tono: "rgba(106, 16, 47, 0.5)" },
  coral: { src: "/flotante-jamaica.png", tono: "rgba(242, 107, 91, 0.3)" },
} as const;

export type CapituloBotellaProps = {
  id: string;
  imagen: { src: string; alt: string; width: number; height: number };
  numeral: string;
  eyebrow: string;
  titulo: string;
  palabra: string;
  subtitulo: string;
  paleta: "vino" | "coral";
  sentidoRotacion: 1 | -1;
  ladoDesktop: "izquierda" | "derecha";
  tarjetas: TarjetaSentido[];
  flotantes?: Flotante[];
};

/**
 * Capítulo reutilizable con pin y efecto 3D falso.
 *
 * Capas (atrás → adelante): degradado de marca, capa orgánica, red de nodos,
 * palabra gigante, rayos, flotantes, sombra, botella y brillo de vidrio. Todo se
 * anima con transform y opacity.
 */
export function CapituloBotella({
  id,
  imagen,
  numeral,
  eyebrow,
  titulo,
  palabra,
  subtitulo,
  paleta,
  sentidoRotacion,
  ladoDesktop,
  tarjetas,
  flotantes = [],
}: CapituloBotellaProps) {
  const ref = useRef<HTMLElement>(null);
  const fondo: Fondo = FONDO_POR_PALETA[paleta];
  const organico = ORGANICO_POR_PALETA[paleta];
  const seccionEtiqueta = eyebrow.split("·")[0].trim();
  const estiloSeccion = {
    "--acento": fondo.acento,
  } as CSSProperties;

  useGSAP(
    () => {
      const seccion = ref.current;
      if (!seccion) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          movil: "(max-width: 767px)",
          escritorio: "(min-width: 768px)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const condiciones = contexto.conditions as {
            movil: boolean;
            escritorio: boolean;
            reducido: boolean;
          };

          const botella = seccion.querySelector<HTMLElement>('[data-capa="botella"]');
          const sombra = seccion.querySelector<HTMLElement>('[data-capa="sombra"]');
          const red = seccion.querySelector<HTMLElement>('[data-capa="red"]');
          const resplandor = seccion.querySelector<HTMLElement>('[data-resplandor]');
          const brillo = seccion.querySelector<HTMLElement>("[data-brillo-banda]");
          const progreso = seccion.querySelector<HTMLElement>("[data-progreso]");
          const palabraGigante = seccion.querySelector<HTMLElement>(
            "[data-palabra-capitulo]",
          );
          const tarjetasEl = gsap.utils.toArray<HTMLElement>(
            "[data-tarjeta]",
            seccion,
          );
          const flotantesEl = gsap.utils.toArray<HTMLElement>(
            "[data-flotante]",
            seccion,
          );

          if (!botella || !sombra || !brillo || !progreso) return;

          // Versión estática: sin pin, sin parallax y con la primera tarjeta visible.
          if (condiciones.reducido) {
            gsap.set(tarjetasEl, { opacity: 0, y: 0 });
            if (tarjetasEl[0]) gsap.set(tarjetasEl[0], { opacity: 1 });
            gsap.set(progreso, { scaleX: 1, transformOrigin: "left center" });
            return;
          }

          const rotacion = condiciones.movil ? 14 : 18;
          const rotacionInicial = rotacion * sentidoRotacion;
          const rotacionFinal = -rotacion * sentidoRotacion;

          gsap.set(tarjetasEl, { opacity: 0, y: 18 });
          if (tarjetasEl[0]) gsap.set(tarjetasEl[0], { opacity: 1, y: 0 });
          gsap.set(progreso, { scaleX: 0, transformOrigin: "left center" });

          const activarWillChange = (activo: boolean) => {
            const valor = activo ? "transform" : "auto";
            [botella, brillo, palabraGigante, ...flotantesEl].forEach(
              (elemento) => {
                if (elemento) elemento.style.willChange = valor;
              },
            );
          };

          const linea = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: seccion,
              start: "top top",
              end: condiciones.movil ? "+=200%" : "+=300%",
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onToggle: (self) => activarWillChange(self.isActive),
            },
          });

          // Botella: baja, rota en Y, cambia la inclinación en X y crece.
          linea.fromTo(
            botella,
            {
              yPercent: condiciones.movil ? 5 : 4,
              rotationY: rotacionInicial,
              rotationX: 4,
              scale: condiciones.movil ? 0.9 : 0.85,
            },
            {
              yPercent: condiciones.movil ? -4 : -5,
              rotationY: rotacionFinal,
              rotationX: -4,
              scale: condiciones.movil ? 1.06 : 1.1,
              duration: 1,
            },
            0,
          );

          // La sombra se reduce a medida que la botella sube.
          linea.fromTo(
            sombra,
            { scaleX: 1, opacity: 0.55 },
            { scaleX: 0.55, opacity: 0.22, duration: 1 },
            0,
          );

          // La palabra gigante recorre su propio parallax horizontal.
          if (palabraGigante) {
            linea.fromTo(
              palabraGigante,
              { xPercent: condiciones.movil ? -4 : -7 },
              { xPercent: condiciones.movil ? 4 : 7, duration: 1 },
              0,
            );
          }

          // Parallax lento de la red (≈0.2x) y rápido de los flotantes (≈1.4x).
          if (red) {
            linea.fromTo(red, { yPercent: 3 }, { yPercent: -3, duration: 1 }, 0);
          }

          if (flotantesEl.length > 0) {
            linea.fromTo(
              flotantesEl,
              { yPercent: 8 },
              { yPercent: -14, duration: 1, stagger: 0.02 },
              0,
            );
          }

          // El brillo de vidrio cruza la botella en diagonal.
          linea.fromTo(
            brillo,
            { xPercent: -160 },
            { xPercent: 320, duration: 1 },
            0,
          );

          linea.fromTo(progreso, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);

          if (resplandor) {
            linea.fromTo(
              resplandor,
              { opacity: 0.5 },
              { opacity: 0.85, duration: 0.55 },
              0,
            );
          }

          // Tarjetas sincronizadas con el avance del scroll. La salida termina
          // antes de la entrada siguiente para que nunca se superpongan.
          const paso = 0.26;
          const primerCambio = 0.22;
          tarjetasEl.forEach((tarjeta, indice) => {
            if (indice === 0) {
              linea.to(
                tarjeta,
                { opacity: 0, y: -16, duration: 0.05 },
                primerCambio,
              );
              return;
            }

            const entrada = primerCambio + 0.05 + (indice - 1) * paso;

            linea.fromTo(
              tarjeta,
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.06 },
              entrada,
            );

            if (indice < tarjetasEl.length - 1) {
              linea.to(
                tarjeta,
                { opacity: 0, y: -16, duration: 0.05 },
                entrada + paso - 0.06,
              );
            }
          });

          return () => {
            activarWillChange(false);
          };
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  const mascaraBrillo: CSSProperties = {
    maskImage: `url(${imagen.src})`,
    maskPosition: "center",
    maskRepeat: "no-repeat",
    maskSize: "100% 100%",
    WebkitMaskImage: `url(${imagen.src})`,
    WebkitMaskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskSize: "100% 100%",
  };

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-titulo`}
      style={estiloSeccion}
      className="relative isolate h-[100svh] overflow-clip"
    >
      <FondoSeccion
        fondo={fondo}
        posicionHalo={ladoDesktop === "izquierda" ? "32% 48%" : "68% 48%"}
      />

      {/* Capa orgánica integrada con el degradado. */}
      <FondoOrganico
        src={organico.src}
        className={cn(
          "top-0 h-full w-[55%]",
          ladoDesktop === "izquierda" ? "left-[-12%]" : "right-[-12%]",
        )}
        tono={organico.tono}
        opacidad={0.3}
        desenfoque={30}
      />

      <Rayos
        intensidad={0.9}
        angulo={ladoDesktop === "izquierda" ? -20 : 20}
        cantidad={4}
        color={`color-mix(in srgb, ${fondo.acento} 26%, transparent)`}
      />

      <div
        data-resplandor
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[70svh] w-[85vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${fondo.halo} 0%, rgba(14,11,10,0) 68%)`,
        }}
      />

      {/* Microtextos de esquina con el nombre de la sección y del vino. */}
      <Microtexto className="left-5 top-6 md:left-8 md:top-8">
        {seccionEtiqueta}
      </Microtexto>
      <Microtexto className="right-5 top-6 text-right md:right-8 md:top-8">
        {titulo}
      </Microtexto>

      <div className="relative mx-auto grid h-full w-full max-w-[1440px] grid-cols-1 items-center px-5 md:grid-cols-2 md:gap-10 md:px-10 lg:px-16">
        {/* Escenario de la botella con perspectiva. */}
        <div
          className={cn(
            "relative mt-[6svh] h-[56svh] w-full md:mt-0 md:h-[84svh]",
            ladoDesktop === "derecha" && "md:order-2",
          )}
        >
          <div className="relative flex h-full w-full items-center justify-center [perspective:1200px]">
            {/* Palabra gigante detrás de la botella. */}
            <div
              data-palabra-capitulo
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
            >
              <WordmarkGigante
                texto={palabra}
                className="inset-0 flex items-center justify-center"
                tamano="clamp(3.4rem, 17vw, 12rem)"
                opacidad={0.14}
                tono={paleta === "vino" ? "crema" : "cobre"}
                parallax={0}
              />
            </div>

            <div
              data-capa="red"
              className="absolute inset-[-6%] z-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
            >
              <RedNodos className="h-full w-full" opacidad={0.35} />
            </div>

            {/* Flotantes desenfocados en dos profundidades: solo desktop. */}
            <div className="absolute inset-0 z-[1] hidden md:block" aria-hidden="true">
              {flotantes.map((flotante, indice) => (
                <div
                  key={`${flotante.src}-${indice}`}
                  data-flotante
                  className={cn("flotante absolute", flotante.clase)}
                >
                  <Image
                    src={flotante.src}
                    alt=""
                    width={400}
                    height={400}
                    sizes="(min-width: 768px) 140px, 0px"
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>

            {/* Sombra elíptica en el piso. */}
            <div
              data-capa="sombra"
              aria-hidden="true"
              className="absolute bottom-[1%] left-1/2 z-[2] h-4 w-[42%] -translate-x-1/2 rounded-[50%] bg-black/75 blur-lg md:h-6"
            />

            {/* Botella: imagen plana animada en 3D falso. */}
            <div
              data-capa="botella"
              className="relative z-[3] flex h-full items-center justify-center [transform-style:preserve-3d]"
            >
              <div className="relative h-[56svh] md:h-[78svh]">
                <Image
                  src={imagen.src}
                  alt={imagen.alt}
                  width={imagen.width}
                  height={imagen.height}
                  loading="lazy"
                  sizes="(max-width: 767px) 60vw, 40vw"
                  className="h-full w-auto object-contain"
                />

                {/* Brillo de vidrio enmascarado por la silueta de la botella. */}
                <div
                  data-brillo
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
                  style={mascaraBrillo}
                >
                  <div
                    data-brillo-banda
                    className="h-full w-[38%] bg-[linear-gradient(105deg,transparent_0%,rgba(255,255,255,0.85)_50%,transparent_100%)] opacity-25"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Panel de texto: abajo en móvil, columna opuesta en desktop. */}
        <div
          className={cn(
            "panel-movil absolute inset-x-0 bottom-0 z-20 px-5 pb-5 pt-16 md:static md:z-auto md:px-0 md:pb-0 md:pt-0",
            ladoDesktop === "derecha" && "md:order-1",
          )}
        >
          <div
            className={cn(
              "relative mx-auto w-full max-w-xl md:mx-0",
            )}
          >
            {/* Protección de lectura sobre la palabra gigante en desktop. */}
            <div
              aria-hidden="true"
              className={cn(
                "absolute -inset-x-6 -inset-y-4 -z-10 hidden md:block",
                ladoDesktop === "izquierda"
                  ? "panel-lectura"
                  : "panel-lectura--derecha",
              )}
            />

            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="block h-px w-8"
                style={{ backgroundColor: fondo.acento }}
              />
              <p className="microtexto" style={{ color: fondo.acento }}>
                {eyebrow}
              </p>
            </div>

            <div className="mt-2 flex items-start gap-4 md:mt-4 md:gap-5">
              <span
                aria-hidden="true"
                className="font-titulo text-[clamp(3rem,11vw,4.6rem)] leading-[0.78] md:text-[clamp(4rem,8vw,6rem)]"
                style={{ color: fondo.acento }}
              >
                {numeral}
              </span>
              <h2
                id={`${id}-titulo`}
                className="titulo-seccion mt-1 max-w-[14ch]"
              >
                {titulo}
              </h2>
            </div>

            <p className="mt-3 max-w-md text-[14px] leading-snug text-crema/70 md:mt-5 md:text-base md:leading-relaxed">
              {subtitulo}
            </p>

            <div className="relative mt-4 h-[148px] md:mt-7 md:h-[196px]">
              {tarjetas.map((tarjeta, indice) => (
                <article
                  key={`${tarjeta.titulo}-${indice}`}
                  data-tarjeta
                  className={cn(
                    "tarjeta-nota absolute inset-0 p-3 md:p-4",
                    indice > 0 && "opacity-0",
                  )}
                >
                  <p
                    className="microtexto"
                    style={{ color: fondo.acento }}
                  >
                    {`0${indice + 1} · ${tarjeta.titulo}`}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-crema/90 md:mt-3 md:text-[17px]">
                    {tarjeta.texto}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3 md:mt-6">
              <div className="relative h-px flex-1 bg-crema/15">
                <div
                  data-progreso
                  className="absolute inset-0 origin-left"
                  style={{
                    backgroundColor: fondo.acento,
                    transform: "scaleX(0)",
                  }}
                />
              </div>
              <span className="microtexto text-crema/40">
                Desliza
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
