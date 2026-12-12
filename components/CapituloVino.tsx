"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";

import {
  LEGAL,
  PRESENTACIONES,
  formatearCop,
  type VinoData,
} from "@/data/sensorial";
import { useCarrito } from "@/lib/carrito";
import { cn } from "@/lib/cn";
import { FONDOS_SECCION, type IdSeccion } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { ArmaTuMesa } from "./ArmaTuMesa";
import { ParticulasAroma } from "./ParticulasAroma";
import { FondoOrganico } from "./kit/FondoOrganico";
import { PuenteSeccion } from "./kit/PuenteSeccion";
import { WordmarkGigante } from "./kit/WordmarkGigante";

export type CapituloVinoProps = {
  sectionId: string;
  fondoId: IdSeccion;
  vino: VinoData;
  wordmark: string;
  fondoOrganicoSrc: string;
  ladoDesktop: "izquierda" | "derecha";
  scriptTransicion?: string;
  slotTacto?: ReactNode;
};

/**
 * Capítulos de vino (Isabella Tinto y Jengibre y Flor de Jamaica).
 * Sticky scroll adaptado a móvil y desktop:
 * - En móvil la botella (z-10, pointer-events-none) acompaña desde el tercio
 *   superior mientras los bloques sensoriales (z-20) entran con velo radial
 *   local, y el bloque final de Maridaje + Compra permanece visible y táctil.
 * - En desktop conserva la grilla lateral de 12 columnas.
 */
export function CapituloVino({
  sectionId,
  fondoId,
  vino,
  wordmark,
  fondoOrganicoSrc,
  ladoDesktop,
  slotTacto,
}: CapituloVinoProps) {
  const ref = useRef<HTMLElement>(null);
  const [olfatoActivo, setOlfatoActivo] = useState(false);
  const { agregarItem, abrirCarrito } = useCarrito();

  const esCoral = vino.paleta === "coral";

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

          const pasos = gsap.utils.toArray<HTMLElement>(
            "[data-vino-paso]",
            ref.current,
          );

          if (reducido) {
            gsap.set(pasos, { opacity: 1, y: 0 });
            return;
          }

          pasos.forEach((paso, indice) => {
            const esUltimo = indice === pasos.length - 1;

            // El último bloque (Maridaje + Compra rápida) queda visible para facilitar el toque
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: paso,
                start: movil ? "top 90%" : "top 85%",
                end: esUltimo
                  ? movil
                    ? "top 55%"
                    : "top 45%"
                  : movil
                    ? "bottom 36%"
                    : "bottom 20%",
                scrub: 0.6,
                onEnter: () => {
                  if (indice === 1) setOlfatoActivo(true);
                },
                onLeave: () => {
                  if (indice === 1) setOlfatoActivo(false);
                },
                onEnterBack: () => {
                  if (indice === 1) setOlfatoActivo(true);
                },
                onLeaveBack: () => {
                  if (indice === 1) setOlfatoActivo(false);
                },
              },
            });

            tl.fromTo(
              paso,
              { opacity: 0, y: movil ? 28 : 36 },
              {
                opacity: 1,
                y: 0,
                ease: "power2.out",
                duration: esUltimo ? 1 : 0.35,
              },
            );

            if (!esUltimo) {
              tl.to(paso, { opacity: 1, duration: 0.3 }).to(paso, {
                opacity: 0,
                y: movil ? -20 : -28,
                ease: "power2.in",
                duration: 0.35,
              });
            }
          });
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      id={sectionId}
      ref={ref}
      className="seccion flex min-h-svh flex-col justify-between py-20 md:py-32"
      style={{ background: FONDOS_SECCION[fondoId].background }}
    >
      {/* Resplandor interno orgánico desde el centro (nunca toca los bordes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: esCoral
            ? "radial-gradient(ellipse 68% 54% at 68% 50%, rgba(242, 107, 91, 0.24) 0%, rgba(14, 11, 10, 0) 70%)"
            : "radial-gradient(ellipse 68% 54% at 32% 50%, rgba(106, 16, 47, 0.34) 0%, rgba(14, 11, 10, 0) 70%)",
        }}
      />

      <FondoOrganico
        src={fondoOrganicoSrc}
        opacidad={0.22}
        escala={1.1}
        className="inset-x-0 bottom-[6%] h-[46svh]"
      />

      <ParticulasAroma paleta={vino.paleta} activo={olfatoActivo} />

      {/* Wordmark gigante sticky detrás de la botella durante todo el recorrido */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-[22svh] z-[2] h-0 w-full lg:top-[28svh]"
      >
        <WordmarkGigante
          texto={wordmark}
          tono={esCoral ? "crema" : "cobre"}
          opacidad={0.18}
          parallax={4}
          tamano="clamp(3.6rem, 19vw, 17rem)"
          className="left-1/2 top-0 -translate-x-1/2"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
        <h2 className="titulo-seccion text-crema">{vino.nombre}</h2>

        <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Botella sticky: en móvil queda en z-10 y pointer-events-none para no tapar controles */}
          <div
            className={cn(
              "pointer-events-none sticky top-8 z-10 flex h-[38svh] items-center justify-center sm:h-[44svh] lg:top-28 lg:z-20 lg:col-span-5 lg:h-[64svh]",
              ladoDesktop === "derecha" ? "lg:order-2" : "lg:order-1",
            )}
          >
            <div
              aria-hidden="true"
              className="absolute bottom-2 h-5 w-32 rounded-full bg-negro/90 blur-md lg:h-6 lg:w-40"
            />

            <div className="relative h-full w-[155px] sm:w-[195px] lg:w-[230px]">
              <Image
                src={vino.imagen.src}
                alt={vino.imagen.alt}
                fill
                sizes="(max-width: 1023px) 195px, 260px"
                className="object-contain drop-shadow-[0_28px_46px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>

          {/* Bloques con datos reales del brochure */}
          <div
            className={cn(
              "relative z-20 space-y-24 pt-6 pb-8 lg:col-span-7 lg:space-y-44 lg:py-20",
              ladoDesktop === "derecha" ? "lg:order-1" : "lg:order-2",
            )}
          >
            {/* Estilo */}
            <article
              data-vino-paso
              className="velo-lectura-movil max-w-xl space-y-2 rounded-3xl px-4 py-5 lg:rounded-none lg:p-0"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-cobre">
                Estilo
              </p>
              <h3 className="font-titulo text-2xl text-crema md:text-4xl">
                {vino.estilo}
              </h3>
              <p className="text-base leading-relaxed text-crema/90 md:text-lg">
                {vino.lema}
              </p>
            </article>

            {/* Perfil sensorial */}
            <article
              data-vino-paso
              className="velo-lectura-movil max-w-xl space-y-3 rounded-3xl px-4 py-5 lg:rounded-none lg:p-0"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-cobre">
                Perfil sensorial
              </p>
              <ul className="space-y-1.5 font-titulo text-2xl text-crema md:text-3xl">
                {vino.perfil.map((nota) => (
                  <li key={nota}>{nota}</li>
                ))}
              </ul>
            </article>

            {/* Temperatura ideal */}
            <article
              data-vino-paso
              className="velo-lectura-movil max-w-xl space-y-3 rounded-3xl px-4 py-5 lg:rounded-none lg:p-0"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-cobre">
                Temperatura ideal
              </p>
              {slotTacto ?? (
                <h3 className="font-titulo text-2xl text-crema md:text-4xl">
                  {vino.temperatura}
                </h3>
              )}
            </article>

            {/* Maridaje y opciones de compra (permanece visible al llegar) */}
            <article
              data-vino-paso
              className="velo-lectura-movil max-w-xl space-y-6 rounded-3xl px-4 py-5 lg:rounded-none lg:p-0"
            >
              <ArmaTuMesa maridaje={vino.maridaje} paleta={vino.paleta} />

              <div className="space-y-4 border-t border-cobre/40 pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs uppercase tracking-[0.22em] text-cobre">
                    Elige tu tamaño para llevar {vino.nombre}
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      agregarItem({
                        productoId: "individual-grande",
                        nombre: PRESENTACIONES.grande.nombre,
                        detalle: `1 × ${PRESENTACIONES.grande.volumenMl} ml`,
                        sabor: vino.nombre,
                        precioUnitarioCop: PRESENTACIONES.grande.precioCop,
                      });
                      abrirCarrito();
                    }}
                    className="group flex flex-col items-start justify-between gap-3 rounded-2xl border border-cobre/70 bg-negro/55 p-4 text-left transition-colors hover:border-crema hover:bg-crema hover:text-negro sm:p-5"
                  >
                    <div className="w-full space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-titulo text-xl text-crema group-hover:text-negro">
                          {PRESENTACIONES.grande.nombre}
                        </span>
                        <span className="text-xs uppercase tracking-[0.16em] text-crema/70 group-hover:text-negro/75">
                          {PRESENTACIONES.grande.volumenMl} ml
                        </span>
                      </div>
                      <p className="text-xs text-crema/70 group-hover:text-negro/75">
                        {PRESENTACIONES.grande.copas}
                      </p>
                    </div>
                    <div className="flex w-full items-center justify-between border-t border-crema/15 pt-3 group-hover:border-negro/15">
                      <span className="font-titulo text-xl text-cobre group-hover:text-negro">
                        {formatearCop(PRESENTACIONES.grande.precioCop)}
                      </span>
                      <span className="rounded-full bg-cobre px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-negro transition-colors group-hover:bg-negro group-hover:text-crema">
                        + Agregar
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      agregarItem({
                        productoId: "individual-piba",
                        nombre: PRESENTACIONES.piba.nombre,
                        detalle: `1 × ${PRESENTACIONES.piba.volumenMl} ml`,
                        sabor: vino.nombre,
                        precioUnitarioCop: PRESENTACIONES.piba.precioCop,
                      });
                      abrirCarrito();
                    }}
                    className="group flex flex-col items-start justify-between gap-3 rounded-2xl border border-crema/30 bg-negro/45 p-4 text-left transition-colors hover:border-crema hover:bg-crema hover:text-negro sm:p-5"
                  >
                    <div className="w-full space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-titulo text-xl text-crema group-hover:text-negro">
                          {PRESENTACIONES.piba.nombre}
                        </span>
                        <span className="text-xs uppercase tracking-[0.16em] text-crema/70 group-hover:text-negro/75">
                          {PRESENTACIONES.piba.volumenMl} ml
                        </span>
                      </div>
                      <p className="text-xs text-crema/70 group-hover:text-negro/75">
                        {PRESENTACIONES.piba.copas}
                      </p>
                    </div>
                    <div className="flex w-full items-center justify-between border-t border-crema/15 pt-3 group-hover:border-negro/15">
                      <span className="font-titulo text-xl text-crema group-hover:text-negro">
                        {formatearCop(PRESENTACIONES.piba.precioCop)}
                      </span>
                      <span className="rounded-full border border-crema/40 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-crema transition-colors group-hover:border-negro group-hover:bg-negro group-hover:text-crema">
                        + Agregar
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <p className="text-[11px] uppercase tracking-[0.18em] text-crema/55">
                {LEGAL.excesoAlcohol}
              </p>
            </article>
          </div>
        </div>
      </div>

      <PuenteSeccion
        color={
          esCoral ? "rgba(189, 97, 42, 0.1)" : "rgba(189, 97, 42, 0.08)"
        }
      />
    </section>
  );
}
