"use client";

import Image from "next/image";

import { useRevelarAlScroll } from "@/hooks/useAnimaciones";
import { MARIDAJES } from "@/lib/contenido";
import { RedNodos } from "./RedNodos";

/** Maridaje en casa: las dos botellas juntas y tres ideas para compartir. */
export function Maridaje() {
  const ref = useRevelarAlScroll<HTMLElement>();

  return (
    <section
      ref={ref}
      id="maridaje"
      aria-labelledby="maridaje-titulo"
      className="relative overflow-hidden bg-negro py-[16svh] md:py-[20svh]"
    >
      <RedNodos
        className="absolute inset-0 h-full w-full opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_72%)]"
        tono="cobre"
        opacidad={0.35}
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-10">
        <header data-revelar className="max-w-2xl">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="block h-px w-10 bg-cobre/70"
            />
            <p className="etiqueta text-cobre">Maridaje en casa</p>
          </div>
          <h2
            id="maridaje-titulo"
            className="titulo mt-6 text-[clamp(2.2rem,6vw,4.4rem)]"
          >
            Tres ideas para abrir sin complicarte.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-crema/70 md:text-base">
            No hace falta una cena de gala: estas ideas salen de lo que ya
            tienes en la cocina.
          </p>
        </header>

        {/* Las dos botellas juntas. */}
        <div
          data-revelar
          className="relative mt-12 flex items-end justify-center md:mt-16"
        >
          <div className="relative -mr-8 w-[32%] max-w-[150px] md:-mr-14 md:max-w-[220px]">
            <div className="rotate-[-7deg]">
              <Image
                src="/botella-isabella.webp"
                alt="Botella de Isabella Tinto de SENSORIAL"
                width={800}
                height={2000}
                loading="lazy"
                sizes="(max-width: 767px) 32vw, 220px"
                className="h-auto w-full"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-3 left-1/2 h-3 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-lg"
            />
          </div>

          <div className="relative w-[32%] max-w-[150px] md:max-w-[220px]">
            <div className="rotate-[6deg]">
              <Image
                src="/botella-jengibre.webp"
                alt="Botella de Jengibre Flor de Jamaica de SENSORIAL"
                width={800}
                height={2000}
                loading="lazy"
                sizes="(max-width: 767px) 32vw, 220px"
                className="h-auto w-full"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-3 left-1/2 h-3 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-lg"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:mt-20 md:grid-cols-3 md:gap-10">
          {MARIDAJES.map((idea) => (
            <article
              key={idea.numero}
              data-revelar
              className="border-t border-cobre/30 pt-5"
            >
              <p className="etiqueta text-cobre">{idea.numero}</p>
              <h3 className="mt-3 font-titulo text-[1.55rem] leading-tight text-crema">
                {idea.titulo}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-crema/70">
                {idea.texto}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
