"use client";

import { Fragment, useRef } from "react";

import { ESENCIA_DATA } from "@/data/sensorial";
import { FONDOS_SECCION } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { Microtexto } from "./kit/Microtexto";
import { PuenteSeccion } from "./kit/PuenteSeccion";
import { WordmarkGigante } from "./kit/WordmarkGigante";

const PALABRAS_FRASE = ESENCIA_DATA.frase.split(" ");

/**
 * 3. ESENCIA (sección silenciosa).
 * Text reveal palabra por palabra al scrollear con espacios reales (sin recortar
 * descendentes como la "g" en móvil) + 4 pilares abiertos sin tarjetas.
 */
export function Esencia() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          movil: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
          escritorio:
            "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const { movil, reducido } = contexto.conditions as {
            movil: boolean;
            escritorio: boolean;
            reducido: boolean;
          };

          const palabras = gsap.utils.toArray<HTMLElement>(
            "[data-esencia-palabra]",
            ref.current,
          );

          if (reducido) {
            gsap.set(palabras, { opacity: 1, y: 0 });
            return;
          }

          gsap.fromTo(
            palabras,
            { opacity: 0.18, y: movil ? 14 : 22 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "[data-esencia-frase]",
                start: movil ? "top 88%" : "top 82%",
                end: movil ? "top 52%" : "top 40%",
                scrub: 0.5,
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
        opacidad={0.09}
        parallax={3}
        tamano="clamp(3.6rem, 20vw, 19rem)"
        className="left-1/2 top-[34%] z-[2] -translate-x-1/2 md:top-[24%]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-12 px-5 md:gap-16 md:px-10">
        {/* Frase principal con Text Reveal limpio y espacios reales */}
        <div data-esencia-frase className="mx-auto max-w-4xl pt-4 text-center md:pt-0">
          <h2 className="font-titulo text-[clamp(1.85rem,7.6vw,5.5rem)] leading-[1.16] tracking-[-0.015em] text-balance text-crema md:leading-[1.05]">
            {PALABRAS_FRASE.map((palabra, idx) => (
              <Fragment key={`${palabra}-${idx}`}>
                <span
                  data-esencia-palabra
                  className="inline-block will-change-transform"
                >
                  {palabra}
                </span>
                {idx < PALABRAS_FRASE.length - 1 ? " " : null}
              </Fragment>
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
