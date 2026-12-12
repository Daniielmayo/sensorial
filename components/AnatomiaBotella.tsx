"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { ANATOMIA_DATA, VINOS } from "@/data/sensorial";
import { cn } from "@/lib/cn";
import { FONDOS_SECCION } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { FondoOrganico } from "./kit/FondoOrganico";
import { Microtexto } from "./kit/Microtexto";
import { PuenteSeccion } from "./kit/PuenteSeccion";
import { Rayos } from "./kit/Rayos";
import { WordmarkGigante } from "./kit/WordmarkGigante";

/**
 * 2. ANATOMÍA DE LA BOTELLA (sección media).
 * Sticky scroll adaptado a móvil y desktop:
 * - En móvil la botella se ubica en el tercio superior (38svh) y los textos
 *   pasan por la zona inferior de lectura con velo radial suave y salida limpia.
 * - En desktop la botella queda fija a la izquierda (64svh) y los textos a la derecha.
 */
export function AnatomiaBotella() {
  const ref = useRef<HTMLElement>(null);
  const [activoId, setActivoId] = useState<string>(ANATOMIA_DATA.puntos[0].id);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          movil: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          escritorio:
            "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const { movil, reducido } = contexto.conditions as {
            movil: boolean;
            escritorio: boolean;
            reducido: boolean;
          };

          const items = gsap.utils.toArray<HTMLElement>(
            "[data-anatomia-item]",
            ref.current,
          );

          if (reducido) {
            gsap.set(items, { opacity: 1, y: 0 });
            return;
          }

          if (movil) {
            items.forEach((item, indice) => {
              const punto = ANATOMIA_DATA.puntos[indice];
              const esUltimo = indice === items.length - 1;

              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: item,
                  start: "top 90%",
                  end: esUltimo ? "top 52%" : "bottom 34%",
                  scrub: 0.5,
                  onEnter: () => punto && setActivoId(punto.id),
                  onEnterBack: () => punto && setActivoId(punto.id),
                },
              });

              tl.fromTo(
                item,
                { opacity: 0, y: 28 },
                { opacity: 1, y: 0, ease: "power2.out", duration: 0.4 },
              );

              if (!esUltimo) {
                tl.to(item, { opacity: 1, duration: 0.25 }).to(item, {
                  opacity: 0,
                  y: -20,
                  ease: "power2.in",
                  duration: 0.35,
                });
              }
            });
            return;
          }

          items.forEach((item, indice) => {
            const punto = ANATOMIA_DATA.puntos[indice];
            gsap.fromTo(
              item,
              { opacity: 0.2, y: 36 },
              {
                opacity: 1,
                y: 0,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: item,
                  start: "top 80%",
                  end: "top 42%",
                  scrub: 0.6,
                  onEnter: () => punto && setActivoId(punto.id),
                  onEnterBack: () => punto && setActivoId(punto.id),
                },
              },
            );
          });
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      id="anatomia"
      ref={ref}
      className="seccion flex min-h-svh flex-col justify-between py-20 md:py-32"
      style={{ background: FONDOS_SECCION.anatomia.background }}
    >
      {/* Resplandor interno oliva suave sin filter: blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 34% 52%, rgba(108, 99, 76, 0.14) 0%, rgba(14, 11, 10, 0) 70%)",
        }}
      />

      <FondoOrganico
        src="/flotante-uvas.png"
        opacidad={0.22}
        escala={1.08}
        className="inset-x-0 bottom-[6%] h-[44svh]"
      />

      <Rayos
        intensidad={0.8}
        angulo={-20}
        cantidad={4}
        color="rgba(232, 221, 204, 0.09)"
      />

      <WordmarkGigante
        texto={ANATOMIA_DATA.wordmark}
        tono="crema"
        opacidad={0.12}
        parallax={0}
        tamano="clamp(2.4rem, 11vw, 9.5rem)"
        className="left-1/2 top-[18%] z-[3] -translate-x-1/2 md:top-[22%]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-8 px-5 md:gap-12 md:px-10">
        <div>
          <h2 className="titulo-seccion text-crema">{ANATOMIA_DATA.titulo}</h2>
        </div>

        {/* Grilla con botella sticky (quieta) y textos fluyendo con el scroll */}
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Botella sticky: en móvil ocupa el tercio superior sin bloquear toques */}
          <div className="pointer-events-none sticky top-8 z-10 flex h-[38svh] items-center justify-center sm:h-[44svh] lg:pointer-events-auto lg:top-28 lg:z-20 lg:col-span-5 lg:h-[64svh]">
            <div
              aria-hidden="true"
              className="absolute bottom-2 h-5 w-36 rounded-full bg-negro/95 blur-md lg:h-6 lg:w-44"
            />

            <div className="relative h-full w-[155px] sm:w-[195px] lg:w-[230px]">
              <Image
                src={VINOS.isabella.imagen.src}
                alt={VINOS.isabella.imagen.alt}
                fill
                sizes="(max-width: 1023px) 195px, 260px"
                className="object-contain drop-shadow-[0_28px_46px_rgba(0,0,0,0.85)]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-6 left-1/3 w-6 rounded-full bg-gradient-to-b from-blanco/30 via-crema/10 to-transparent opacity-50 blur-md mix-blend-screen"
              />

              {ANATOMIA_DATA.puntos.map((punto) => {
                const seleccionado = punto.id === activoId;
                return (
                  <button
                    key={punto.id}
                    type="button"
                    onClick={() => setActivoId(punto.id)}
                    aria-label={`${punto.titulo}: ${punto.texto}`}
                    aria-pressed={seleccionado}
                    style={{ top: punto.top, left: punto.left }}
                    className={cn(
                      "pointer-events-auto absolute z-30 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-300",
                      seleccionado ? "scale-125" : "hover:scale-110",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-3.5 w-3.5 rounded-full border transition-all duration-300",
                        seleccionado
                          ? "border-crema bg-cobre"
                          : "border-crema/70 bg-negro/50",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Textos abiertos: en móvil llevan velo radial suave para leer sobre la botella */}
          <div className="relative z-20 space-y-24 pt-6 pb-8 lg:col-span-7 lg:space-y-44 lg:py-24">
            {ANATOMIA_DATA.puntos.map((punto) => (
              <article
                key={punto.id}
                data-anatomia-item
                onMouseEnter={() => setActivoId(punto.id)}
                className="velo-lectura-movil max-w-2xl space-y-3 rounded-3xl px-4 py-5 lg:space-y-4 lg:rounded-none lg:px-0 lg:py-4"
              >
                <h3 className="font-titulo text-2xl text-cobre sm:text-3xl md:text-4xl lg:text-5xl">
                  {punto.titulo}
                </h3>
                <p className="text-base leading-relaxed text-crema md:text-lg lg:text-xl">
                  {punto.texto}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between text-crema/55">
          <Microtexto className="static whitespace-pre-line text-left">
            {ANATOMIA_DATA.microIzquierda}
          </Microtexto>
          <Microtexto className="static whitespace-pre-line text-right">
            {ANATOMIA_DATA.microDerecha}
          </Microtexto>
        </div>
      </div>

      <PuenteSeccion color="rgba(106, 16, 47, 0.08)" />
    </section>
  );
}
