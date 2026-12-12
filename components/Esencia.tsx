"use client";

import { useRef } from "react";

import { ESENCIA_DATA } from "@/data/sensorial";
import { FONDOS_SECCION } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { Microtexto } from "./kit/Microtexto";
import { PuenteSeccion } from "./kit/PuenteSeccion";
import { WordmarkGigante } from "./kit/WordmarkGigante";

const PALABRAS_FRASE = ESENCIA_DATA.frase.split(" ");

/**
 * 3. ESENCIA (sección silenciosa).
 * Text reveal palabra por palabra al scrollear + 4 pilares abiertos sin tarjetas
 * ni puntos parpadeantes.
 */
export function Esencia() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          normal: "(prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const { reducido } = contexto.conditions as {
            normal: boolean;
            reducido: boolean;
          };

          const palabras = gsap.utils.toArray<HTMLElement>(
            "[data-esencia-palabra]",
            ref.current,
          );

          if (reducido) {
            gsap.set(palabras, { opacity: 1, yPercent: 0 });
            return;
          }

          gsap.fromTo(
            palabras,
            { opacity: 0.15, yPercent: 65 },
            {
              opacity: 1,
              yPercent: 0,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: "[data-esencia-frase]",
                start: "top 80%",
                end: "top 35%",
                scrub: 0.6,
              },
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      id="esencia"
      ref={ref}
      className="seccion flex min-h-svh flex-col justify-between py-20 md:py-36"
      style={{ background: FONDOS_SECCION.esencia.background }}
    >
      {/* Resplandor interno vino bajo (sección silenciosa) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 48%, rgba(106, 16, 47, 0.14) 0%, rgba(14, 11, 10, 0) 70%)",
        }}
      />

      <WordmarkGigante
        texto={ESENCIA_DATA.wordmark}
        tono="cobre"
        opacidad={0.11}
        parallax={3}
        tamano="clamp(3.8rem, 21vw, 19rem)"
        className="left-1/2 top-[20%] z-[2] -translate-x-1/2 md:top-[24%]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-12 px-5 md:gap-16 md:px-10">
        {/* Frase principal con Text Reveal por palabra */}
        <div data-esencia-frase className="mx-auto max-w-4xl text-center">
          <h2 className="titulo text-crema">
            {PALABRAS_FRASE.map((palabra, idx) => (
              <span
                key={`${palabra}-${idx}`}
                className="mr-[0.26em] inline-block overflow-hidden align-bottom last:mr-0"
              >
                <span data-esencia-palabra className="inline-block">
                  {palabra}
                </span>
              </span>
            ))}
          </h2>
        </div>

        {/* 4 pilares sin números y con mayor protagonismo */}
        <div className="grid gap-10 sm:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
          {ESENCIA_DATA.pilares.map((pilar) => (
            <article
              key={pilar.numero}
              className="space-y-3 border-t border-cobre/35 pt-6"
            >
              <h3 className="font-titulo text-2xl leading-snug text-crema md:text-3xl">
                {pilar.titulo}
              </h3>
              <p className="text-base leading-relaxed text-crema/85 md:text-lg">
                {pilar.texto}
              </p>
            </article>
          ))}
        </div>

        <div className="flex items-end justify-between border-t border-crema/10 pt-4 text-crema/60">
          <Microtexto className="static whitespace-pre-line text-left">
            {ESENCIA_DATA.microIzquierda}
          </Microtexto>
          <Microtexto className="static whitespace-pre-line text-right">
            {ESENCIA_DATA.microDerecha}
          </Microtexto>
        </div>
      </div>

      <PuenteSeccion color="rgba(106, 16, 47, 0.12)" />
    </section>
  );
}
