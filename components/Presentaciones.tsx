"use client";

import Image from "next/image";
import { useRef } from "react";

import {
  PRESENTACIONES,
  PRESENTACIONES_DATA,
  VINOS,
  formatearCop,
} from "@/data/sensorial";
import { FONDOS_SECCION } from "@/lib/estetica";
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

/**
 * 6. PRESENTACIONES (sección media).
 * Botella Grande (750 ml) y Piba Personal (180 ml) a escala relativa,
 * con copas ilustradas, datos reales, wordmark "TU MEDIDA" detrás y CTA "Ver carta".
 */
export function Presentaciones() {
  const ref = useRef<HTMLElement>(null);
  const grande = PRESENTACIONES.grande;
  const piba = PRESENTACIONES.piba;

  return (
    <section
      id="presentaciones"
      ref={ref}
      className="seccion flex min-h-svh flex-col justify-between py-20 md:py-32"
      style={{ background: FONDOS_SECCION.presentaciones.background }}
    >
      {/* Resplandor interno cobre medio sin filter: blur */}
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

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-10 px-5 md:gap-12 md:px-10">
        {/* Cabecera */}
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <h2 className="titulo-seccion text-crema">
            {PRESENTACIONES_DATA.titulo}
          </h2>
          <p className="text-sm text-crema/75 md:text-base">
            {PRESENTACIONES_DATA.subtitulo}
          </p>
        </div>

        {/* Comparativa a escala relativa */}
        <div className="grid items-end gap-6 md:grid-cols-2 md:gap-8">
          {/* Botella Grande 750 ml */}
          <article
            data-pres-entrada
            className="flex flex-col items-center gap-5 rounded-3xl border border-crema/15 bg-negro/55 p-5 text-center backdrop-blur-md sm:p-6 md:gap-6 md:p-8"
          >
            <div className="relative flex h-[240px] w-full items-end justify-center sm:h-[300px] md:h-[380px]">
              <div
                aria-hidden="true"
                className="absolute bottom-0 h-5 w-32 rounded-full bg-negro/95 blur-md md:w-36"
              />
              <div className="relative h-full w-[125px] md:w-[140px]">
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
              <h3 className="font-titulo text-2xl text-crema md:text-3xl">
                {grande.nombre}
              </h3>
              <p className="font-titulo text-xl text-crema">
                {formatearCop(grande.precioCop)}
              </p>
              <p className="text-sm text-crema/75">{grande.descripcion}</p>

              {/* 6 copas ilustradas */}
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

          {/* Piba Personal 180 ml (escala relativa más pequeña, sin aire muerto en móvil) */}
          <article
            data-pres-entrada
            className="flex flex-col items-center gap-5 rounded-3xl border border-crema/15 bg-negro/55 p-5 text-center backdrop-blur-md sm:p-6 md:gap-6 md:p-8"
          >
            <div className="relative flex h-[155px] w-full items-end justify-center sm:h-[190px] md:h-[380px]">
              <div
                aria-hidden="true"
                className="absolute bottom-0 h-4 w-24 rounded-full bg-negro/95 blur-md md:w-28"
              />
              <div className="relative h-full w-[92px] md:h-[58%] md:w-[105px]">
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
              <h3 className="font-titulo text-2xl text-crema md:text-3xl">
                {piba.nombre}
              </h3>
              <p className="font-titulo text-xl text-crema">
                {formatearCop(piba.precioCop)}
              </p>
              <p className="text-sm text-crema/75">{piba.descripcion}</p>

              {/* 1 copa generosa ilustrada */}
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

        {/* CTA Ver carta */}
        <div data-pres-entrada className="flex justify-center">
          <Pildora
            href="#carta"
            variante="rellena"
            tamano="lg"
            className="w-full sm:w-auto"
          >
            {PRESENTACIONES_DATA.cta}
          </Pildora>
        </div>

        {/* Microtextos en las esquinas */}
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
