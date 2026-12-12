"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { useRef } from "react";

import { cn } from "@/lib/cn";
import type { Flotante, TarjetaSentido } from "@/lib/contenido";
import { gsap, useGSAP } from "@/lib/gsap";
import { RedNodos } from "./RedNodos";

const PALETAS = {
  vino: {
    fondo: "#22050e",
    resplandor: "rgba(106, 16, 47, 0.55)",
    acento: "#BD612A",
  },
  coral: {
    fondo: "#1a0806",
    resplandor: "rgba(242, 107, 91, 0.24)",
    acento: "#F26B5B",
  },
} as const;

export type CapituloBotellaProps = {
  id: string;
  imagen: { src: string; alt: string; width: number; height: number };
  numeral: string;
  eyebrow: string;
  titulo: string;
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
 * Capas (atrás → adelante): red de nodos, flotantes de desktop, botella,
 * sombra elíptica y brillo de vidrio. Todo se anima con transform y opacity.
 */
export function CapituloBotella({
  id,
  imagen,
  numeral,
  eyebrow,
  titulo,
  subtitulo,
  paleta,
  sentidoRotacion,
  ladoDesktop,
  tarjetas,
  flotantes = [],
}: CapituloBotellaProps) {
  const ref = useRef<HTMLElement>(null);
  const color = PALETAS[paleta];
  const estiloSeccion = {
    "--acento": color.acento,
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
            [botella, brillo, ...flotantesEl].forEach((elemento) => {
              elemento.style.willChange = valor;
            });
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

          // Tarjetas sincronizadas con el avance del scroll.
          const paso = 0.24;
          tarjetasEl.forEach((tarjeta, indice) => {
            if (indice === 0) {
              linea.to(
                tarjeta,
                { opacity: 0, y: -16, duration: 0.06 },
                0.235,
              );
              return;
            }

            const entrada = 0.235 + (indice - 1) * paso;

            linea.fromTo(
              tarjeta,
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.07 },
              entrada,
            );

            if (indice < tarjetasEl.length - 1) {
              linea.to(
                tarjeta,
                { opacity: 0, y: -16, duration: 0.06 },
                entrada + paso - 0.02,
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
      className="relative isolate h-[100svh] overflow-hidden"
    >
      {/* Fondo del capítulo y resplandor detrás de la botella. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(ellipse at ${ladoDesktop === "izquierda" ? "30%" : "70%"} 48%, ${color.resplandor} 0%, rgba(14,11,10,0) 60%), ${color.fondo}`,
        }}
      />
      <div
        data-resplandor
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[70svh] w-[85vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${color.resplandor} 0%, rgba(14,11,10,0) 68%)`,
        }}
      />

      <div className="relative mx-auto grid h-full w-full max-w-[1440px] grid-cols-1 items-center px-5 md:grid-cols-2 md:gap-10 md:px-10 lg:px-16">
        {/* Escenario de la botella con perspectiva. */}
        <div
          className={cn(
            "relative mt-[4svh] h-[58svh] w-full md:mt-0 md:h-[84svh]",
            ladoDesktop === "derecha" && "md:order-2",
          )}
        >
          <div className="relative flex h-full w-full items-center justify-center [perspective:1200px]">
            <div
              data-capa="red"
              className="absolute inset-[-6%] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
            >
              <RedNodos className="h-full w-full" opacidad={0.35} />
            </div>

            {/* Flotantes desenfocados: solo desktop. */}
            <div className="absolute inset-0 hidden md:block" aria-hidden="true">
              {flotantes.map((flotante, indice) => (
                <div
                  key={`${flotante.src}-${indice}`}
                  data-flotante
                  className={cn("absolute", flotante.clase)}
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
              className="absolute bottom-[1%] left-1/2 h-4 w-[42%] -translate-x-1/2 rounded-[50%] bg-black/75 blur-lg md:h-6"
            />

            {/* Botella: imagen plana animada en 3D falso. */}
            <div
              data-capa="botella"
              className="relative flex h-full items-center justify-center [transform-style:preserve-3d]"
            >
              <div className="relative h-[58svh] md:h-[80svh]">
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
          <div className="mx-auto w-full max-w-xl md:mx-0">
            <p
              className="etiqueta"
              style={{ color: color.acento }}
            >
              {eyebrow}
            </p>

            <div className="mt-2 flex items-start gap-4 md:mt-4 md:gap-5">
              <span
                aria-hidden="true"
                className="font-titulo text-[clamp(3rem,11vw,4.6rem)] leading-[0.78] md:text-[clamp(4rem,8vw,6rem)]"
                style={{ color: color.acento }}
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

            <div className="relative mt-4 h-[132px] md:mt-8 md:h-[184px]">
              {tarjetas.map((tarjeta, indice) => (
                <article
                  key={`${tarjeta.titulo}-${indice}`}
                  data-tarjeta
                  className={cn(
                    "absolute inset-0",
                    indice > 0 && "opacity-0",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-px w-10 opacity-60"
                    style={{ backgroundColor: color.acento }}
                  />
                  <p
                    className="etiqueta pt-3"
                    style={{ color: color.acento }}
                  >
                    {`0${indice + 1} · ${tarjeta.titulo}`}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-crema/85 md:mt-3 md:text-[17px]">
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
                    backgroundColor: color.acento,
                    transform: "scaleX(0)",
                  }}
                />
              </div>
              <span className="etiqueta text-[9px] text-crema/40">
                Desliza
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
