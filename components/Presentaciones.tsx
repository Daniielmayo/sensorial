"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import {
  PRESENTACIONES,
  PRESENTACIONES_DATA,
  VINOS,
  formatearCop,
  type PresentacionData,
} from "@/data/sensorial";
import { cn } from "@/lib/cn";
import { FONDOS_SECCION } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { Microtexto } from "./kit/Microtexto";
import { Pildora } from "./kit/Pildora";
import { PuenteSeccion } from "./kit/PuenteSeccion";
import { Rayos } from "./kit/Rayos";
import { WordmarkGigante } from "./kit/WordmarkGigante";

/** Icono SVG minimalista de copa de vino para representar el rendimiento. */
function CopaIlustrada() {
  return (
    <svg
      viewBox="0 0 24 34"
      className="h-6 w-4 text-cobre"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 2h14l-1.2 9.5a5.8 5.8 0 0 1-11.6 0L5 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M12 17v13M7.5 31h9"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TarjetaPresentacionMovil({
  presentacion,
  imagenSrc,
  esPiba,
}: {
  presentacion: PresentacionData;
  imagenSrc: string;
  esPiba: boolean;
}) {
  const cantidadCopas = esPiba ? 1 : 6;

  return (
    <article className="mx-auto flex h-full w-full max-w-[340px] flex-col items-center justify-between gap-3.5 rounded-3xl border border-crema/15 bg-negro/55 p-4 text-center backdrop-blur-md sm:p-5">
      <div className="relative flex h-[175px] w-full items-end justify-center sm:h-[210px]">
        <div
          aria-hidden="true"
          className={cn(
            "absolute bottom-0 rounded-full bg-negro/95 blur-md",
            esPiba ? "h-3.5 w-24" : "h-4 w-32",
          )}
        />
        <div
          className={cn(
            "relative",
            esPiba ? "h-[60%] w-[84px]" : "h-full w-[115px]",
          )}
        >
          <Image
            src={imagenSrc}
            alt={`${presentacion.nombre} ${presentacion.volumenMl} ml`}
            fill
            sizes={esPiba ? "84px" : "115px"}
            className="object-contain object-bottom drop-shadow-[0_22px_34px_rgba(0,0,0,0.8)]"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="etiqueta text-cobre">{presentacion.volumenMl} ml</p>
        <h3 className="font-titulo text-2xl text-crema">
          {presentacion.nombre}
        </h3>
        <p className="font-titulo text-xl text-crema">
          {formatearCop(presentacion.precioCop)}
        </p>
        <p className="text-xs leading-relaxed text-crema/75 sm:text-sm">
          {presentacion.descripcion}
        </p>

        <div className="flex flex-col items-center gap-1.5 pt-1.5">
          <div className="flex items-center justify-center gap-1.5">
            {Array.from({ length: cantidadCopas }).map((_, idx) => (
              <CopaIlustrada key={idx} />
            ))}
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-crema/65">
            {presentacion.copas}
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * 6. PRESENTACIONES ("Dos tamaños, el mismo cuidado.").
 * - En móvil (< 768px): al hacer scroll hacia abajo, el contenedor interno
 *   (.pin-inner) se fija y desliza horizontalmente (swipe tipo slider) de
 *   Botella Grande (750 ml) a Piba Personal (180 ml).
 * - En desktop (>= 768px): comparativa lado a lado a escala relativa.
 */
export function Presentaciones() {
  const ref = useRef<HTMLElement>(null);
  const pinMovilRef = useRef<HTMLDivElement>(null);
  const [indiceMovil, setIndiceMovil] = useState<0 | 1>(0);

  const grande = PRESENTACIONES.grande;
  const piba = PRESENTACIONES.piba;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          const contenedorPin = pinMovilRef.current;
          if (!contenedorPin) return;

          gsap.set("[data-pres-slide='1']", { scale: 0.93, opacity: 0.45 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: contenedorPin,
              start: "top top",
              end: "+=115%",
              pin: contenedorPin,
              scrub: 0.55,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                setIndiceMovil(self.progress >= 0.5 ? 1 : 0);
              },
            },
          });

          // Pequeña pausa inicial, swipe horizontal hacia Piba, y pausa final
          tl.to({}, { duration: 0.14 })
            .to(
              "[data-pres-pista]",
              {
                xPercent: -50,
                ease: "power2.inOut",
                duration: 0.72,
              },
              0.14,
            )
            .to(
              "[data-pres-slide='0']",
              {
                scale: 0.93,
                opacity: 0.45,
                ease: "power2.inOut",
                duration: 0.72,
              },
              0.14,
            )
            .to(
              "[data-pres-slide='1']",
              {
                scale: 1,
                opacity: 1,
                ease: "power2.inOut",
                duration: 0.72,
              },
              0.14,
            )
            .to({}, { duration: 0.14 });
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      id="presentaciones"
      ref={ref}
      className="seccion md:py-32"
      style={{ background: FONDOS_SECCION.presentaciones.background }}
    >
      {/* Resplandor interno cobre medio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 52%, rgba(189, 97, 42, 0.14) 0%, rgba(14, 11, 10, 0) 70%)",
        }}
      />

      <Rayos
        intensidad={0.7}
        angulo={-20}
        cantidad={3}
        color="rgba(232, 221, 204, 0.08)"
      />

      <WordmarkGigante
        texto={PRESENTACIONES_DATA.wordmark}
        tono="crema"
        opacidad={0.14}
        parallax={4}
        tamano="clamp(3.2rem, 16vw, 14.5rem)"
        className="left-1/2 top-[18%] z-[2] -translate-x-1/2 md:top-[24%]"
      />

      {/* MÓVIL (< 768px): Escenario .pin-inner que desliza los vinos en horizontal al bajar */}
      <div
        ref={pinMovilRef}
        className="pin-inner relative z-10 flex min-h-svh flex-col justify-between pt-8 pb-24 md:hidden"
      >
        <div className="space-y-3 px-5 text-center">
          <h2 className="titulo-seccion text-crema">
            {PRESENTACIONES_DATA.titulo}
          </h2>
          <p className="mx-auto max-w-sm text-xs leading-relaxed text-crema/75 sm:text-sm">
            {PRESENTACIONES_DATA.subtitulo}
          </p>

          {/* Indicador visual del swipe sincronizado con el scroll */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-2 pt-1"
          >
            <span
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                indiceMovil === 0 ? "w-8 bg-cobre" : "w-2.5 bg-crema/25",
              )}
            />
            <span
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                indiceMovil === 1 ? "w-8 bg-cobre" : "w-2.5 bg-crema/25",
              )}
            />
          </div>
        </div>

        {/* Pista horizontal controlada por el scroll vertical (apilada si reduce movimiento) */}
        <div className="w-full overflow-x-clip py-2">
          <div
            data-pres-pista
            className="flex w-[200%] items-stretch will-change-transform motion-reduce:w-full motion-reduce:flex-col motion-reduce:gap-5"
          >
            <div
              data-pres-slide="0"
              className="w-1/2 shrink-0 px-5 will-change-transform motion-reduce:w-full"
            >
              <TarjetaPresentacionMovil
                presentacion={grande}
                imagenSrc={VINOS.isabella.imagen.src}
                esPiba={false}
              />
            </div>

            <div
              data-pres-slide="1"
              className="w-1/2 shrink-0 px-5 will-change-transform motion-reduce:w-full"
            >
              <TarjetaPresentacionMovil
                presentacion={piba}
                imagenSrc={VINOS.jengibre.imagen.src}
                esPiba
              />
            </div>
          </div>
        </div>

        <div className="px-5">
          <Pildora href="#carta" variante="rellena" className="w-full">
            {PRESENTACIONES_DATA.cta}
          </Pildora>
        </div>
      </div>

      {/* DESKTOP (>= 768px): Comparativa a escala relativa lado a lado */}
      <div className="relative z-10 mx-auto hidden w-full max-w-7xl flex-1 flex-col justify-between gap-12 px-10 md:flex">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <h2 className="titulo-seccion text-crema">
            {PRESENTACIONES_DATA.titulo}
          </h2>
          <p className="text-base text-crema/75">
            {PRESENTACIONES_DATA.subtitulo}
          </p>
        </div>

        <div className="grid items-end gap-8 md:grid-cols-2">
          {/* Botella Grande 750 ml */}
          <article className="flex flex-col items-center gap-6 rounded-3xl border border-crema/15 bg-negro/55 p-8 text-center backdrop-blur-md">
            <div className="relative flex h-[380px] w-full items-end justify-center">
              <div
                aria-hidden="true"
                className="absolute bottom-0 h-5 w-36 rounded-full bg-negro/95 blur-md"
              />
              <div className="relative h-full w-[140px]">
                <Image
                  src={VINOS.isabella.imagen.src}
                  alt={`${grande.nombre} ${grande.volumenMl} ml`}
                  fill
                  sizes="140px"
                  className="object-contain object-bottom drop-shadow-[0_24px_38px_rgba(0,0,0,0.8)]"
                />
              </div>
            </div>

            <div className="space-y-3">
              <p className="etiqueta text-cobre">{grande.volumenMl} ml</p>
              <h3 className="font-titulo text-3xl text-crema">
                {grande.nombre}
              </h3>
              <p className="font-titulo text-xl text-crema">
                {formatearCop(grande.precioCop)}
              </p>
              <p className="text-sm text-crema/75">{grande.descripcion}</p>

              <div className="flex flex-col items-center gap-2 pt-2">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <CopaIlustrada key={idx} />
                  ))}
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-crema/65">
                  {grande.copas}
                </span>
              </div>
            </div>
          </article>

          {/* Piba Personal 180 ml */}
          <article className="flex flex-col items-center gap-6 rounded-3xl border border-crema/15 bg-negro/55 p-8 text-center backdrop-blur-md">
            <div className="relative flex h-[380px] w-full items-end justify-center">
              <div
                aria-hidden="true"
                className="absolute bottom-0 h-4 w-28 rounded-full bg-negro/95 blur-md"
              />
              <div className="relative h-[58%] w-[105px]">
                <Image
                  src={VINOS.jengibre.imagen.src}
                  alt={`${piba.nombre} ${piba.volumenMl} ml`}
                  fill
                  sizes="105px"
                  className="object-contain object-bottom drop-shadow-[0_20px_32px_rgba(0,0,0,0.75)]"
                />
              </div>
            </div>

            <div className="space-y-3">
              <p className="etiqueta text-cobre">{piba.volumenMl} ml</p>
              <h3 className="font-titulo text-3xl text-crema">{piba.nombre}</h3>
              <p className="font-titulo text-xl text-crema">
                {formatearCop(piba.precioCop)}
              </p>
              <p className="text-sm text-crema/75">{piba.descripcion}</p>

              <div className="flex flex-col items-center gap-2 pt-2">
                <div className="flex items-center justify-center">
                  <CopaIlustrada />
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-crema/65">
                  {piba.copas}
                </span>
              </div>
            </div>
          </article>
        </div>

        <div className="flex justify-center">
          <Pildora href="#carta" variante="rellena" tamano="lg">
            {PRESENTACIONES_DATA.cta}
          </Pildora>
        </div>

        <div className="flex items-end justify-between border-t border-crema/10 pt-4 text-crema/60">
          <Microtexto className="static whitespace-pre-line text-left">
            {PRESENTACIONES_DATA.microIzquierda}
          </Microtexto>
          <Microtexto className="static whitespace-pre-line text-right">
            {PRESENTACIONES_DATA.microDerecha}
          </Microtexto>
        </div>
      </div>

      <PuenteSeccion color="rgba(189, 97, 42, 0.08)" />
    </section>
  );
}
