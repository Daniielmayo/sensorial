"use client";

import { useRef } from "react";

import { PALABRAS } from "@/lib/contenido";
import { MANIFIESTO } from "@/lib/contenido";
import { FONDOS } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { FondoOrganico } from "./kit/FondoOrganico";
import { FondoSeccion } from "./kit/FondoSeccion";
import { Microtexto } from "./kit/Microtexto";
import { Rayos } from "./kit/Rayos";
import { WordmarkGigante } from "./kit/WordmarkGigante";
import { RedNodos } from "./RedNodos";

const PALABRAS_TEXTO = MANIFIESTO.split(" ");

/**
 * Manifiesto: la sección silenciosa de la página.
 *
 * Mucho aire, un solo microtexto, la palabra SENTIR casi invisible y la red de
 * nodos dibujándose por detrás de la frase. El texto se revela palabra por
 * palabra con el scroll, sin ningún otro efecto.
 */
export function Manifiesto() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const seccion = ref.current;
      if (!seccion) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          normal: "(prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const condiciones = contexto.conditions as {
            normal: boolean;
            reducido: boolean;
          };

          const lineas = gsap.utils.toArray<SVGPathElement>(
            "[data-red-nodos] path",
            seccion,
          );
          const nodos = gsap.utils.toArray<SVGCircleElement>(
            "[data-nodo]",
            seccion,
          );

          if (condiciones.reducido) {
            gsap.set("[data-palabra]", { opacity: 1 });
            gsap.set("[data-manifiesto-linea]", { scaleX: 1 });
            gsap.set(lineas, { strokeDasharray: "none", strokeDashoffset: 0 });
            gsap.set(nodos, { opacity: 1 });
            return;
          }

          gsap.set(lineas, { strokeDasharray: 1, strokeDashoffset: 1 });
          gsap.set(nodos, { opacity: 0 });

          gsap.fromTo(
            "[data-palabra]",
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.12,
              ease: "none",
              scrollTrigger: {
                trigger: seccion,
                start: "top 78%",
                end: "bottom 66%",
                scrub: 0.5,
              },
            },
          );

          gsap.fromTo(
            "[data-manifiesto-linea]",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: seccion,
                start: "top 82%",
                end: "bottom 70%",
                scrub: 0.5,
              },
            },
          );

          // La red se dibuja mientras avanza la lectura.
          gsap.to(lineas, {
            strokeDashoffset: 0,
            duration: 2.4,
            stagger: 0.02,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: seccion,
              start: "top 75%",
              end: "bottom 60%",
              scrub: 0.7,
            },
          });

          gsap.to(nodos, {
            opacity: 0.7,
            duration: 1,
            stagger: 0.01,
            scrollTrigger: {
              trigger: seccion,
              start: "top 65%",
              end: "bottom 60%",
              scrub: 0.7,
            },
          });
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="manifiesto"
      aria-labelledby="manifiesto-titulo"
      className="relative isolate overflow-clip py-[20svh] md:py-[24svh]"
      style={{ ["--acento" as string]: FONDOS.manifiesto.acento }}
    >
      <FondoSeccion fondo={FONDOS.manifiesto} posicionHalo="50% 40%" />

      {/* Capa orgánica muy desenfocada: textura, no fotografía protagonista. */}
      <FondoOrganico
        src="/flotante-uvas.png"
        className="left-[-10%] top-[10%] h-[60%] w-[45%] opacity-25"
        tono={FONDOS.manifiesto.arriba}
        opacidad={0.18}
        desenfoque={38}
      />

      <WordmarkGigante
        texto={PALABRAS.manifiesto}
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        tamano="clamp(5rem, 26vw, 20rem)"
        opacidad={0.06}
        tono="crema"
        parallax={1.5}
      />

      {/* Red dibujada entre las palabras. */}
      <RedNodos
        className="absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
        tono="cobre"
        opacidad={0.3}
      />

      <Rayos
        intensidad={0.3}
        angulo={-30}
        cantidad={2}
        color="rgba(189, 97, 42, 0.12)"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-10">
        <div className="flex items-center gap-4">
          <span
            data-manifiesto-linea
            aria-hidden="true"
            className="block h-px w-12 origin-left bg-cobre/70"
          />
          <p className="etiqueta text-cobre">Manifiesto</p>
        </div>

        {/* Velo de lectura sobre la palabra gigante. */}
        <div className="relative mt-8 md:mt-10">
          <div
            aria-hidden="true"
            className="panel-lectura absolute -inset-x-4 -inset-y-5 -z-10 blur-[2px]"
          />
          <h2
            id="manifiesto-titulo"
            aria-label={MANIFIESTO}
            data-revelar
            className="titulo text-[clamp(1.85rem,5.2vw,4rem)] leading-[1.12]"
          >
            {PALABRAS_TEXTO.map((palabra, indice) => (
              <span key={`${palabra}-${indice}`}>
                <span data-palabra aria-hidden="true" className="inline-block">
                  {palabra}
                </span>{" "}
              </span>
            ))}
          </h2>
        </div>
      </div>

      <Microtexto className="bottom-8 right-6 text-right md:bottom-10 md:right-10">
        Hecho a mano · Medellín
      </Microtexto>
    </section>
  );
}
