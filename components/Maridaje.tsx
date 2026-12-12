"use client";

import Image from "next/image";
import { useRef } from "react";

import { MARIDAJES, PALABRAS } from "@/lib/contenido";
import { FONDOS } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { FondoOrganico } from "./kit/FondoOrganico";
import { FondoSeccion } from "./kit/FondoSeccion";
import { Microtexto } from "./kit/Microtexto";
import { Rayos } from "./kit/Rayos";
import { Script } from "./kit/Script";
import { WordmarkGigante } from "./kit/WordmarkGigante";

/**
 * Maridaje en casa: sección de intensidad media.
 *
 * La palabra MESA vive detrás de las tarjetas; cada idea trae una capa orgánica
 * de apoyo, borde fino y una rotación de ±2° que se endereza al entrar.
 */
export function Maridaje() {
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

          const tarjetas = gsap.utils.toArray<HTMLElement>(
            "[data-tarjeta-maridaje]",
            seccion,
          );

          if (condiciones.reducido) {
            gsap.set(tarjetas, { rotate: 0 });
            return;
          }

          tarjetas.forEach((tarjeta, indice) => {
            // La rotación inicial la pone GSAP: si viniera de una clase de
            // Tailwind, el transform de la animación no la reemplazaría.
            gsap.set(tarjeta, { rotate: indice % 2 === 0 ? -2 : 1.6 });

            gsap.to(tarjeta, {
              rotate: 0,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: tarjeta,
                start: "top 88%",
                once: true,
              },
            });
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
      id="maridaje"
      aria-labelledby="maridaje-titulo"
      className="relative isolate overflow-clip py-[16svh] md:py-[20svh]"
      style={{ ["--acento" as string]: FONDOS.maridaje.acento }}
    >
      <FondoSeccion fondo={FONDOS.maridaje} posicionHalo="50% 30%" />

      <FondoOrganico
        src="/flotante-uvas.png"
        className="right-[-8%] top-[6%] h-[52%] w-[42%]"
        tono={FONDOS.maridaje.arriba}
        opacidad={0.2}
        desenfoque={34}
      />

      <WordmarkGigante
        texto={PALABRAS.maridaje}
        className="left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2"
        tamano="clamp(5rem, 30vw, 22rem)"
        opacidad={0.08}
        tono="cobre"
        parallax={2}
      />

      <Rayos
        intensidad={0.45}
        angulo={-14}
        cantidad={3}
        color="rgba(189, 97, 42, 0.14)"
      />

      <Microtexto className="left-5 top-8 md:left-10 md:top-10">
        Maridaje en casa
      </Microtexto>
      <Microtexto className="right-5 top-8 text-right md:right-10 md:top-10">
        Sin ceremonia
      </Microtexto>

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
        <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div data-revelar className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="block h-px w-10 bg-cobre/70" />
              <p className="etiqueta text-cobre">Maridaje en casa</p>
            </div>
            <h2
              id="maridaje-titulo"
              className="titulo mt-6 text-[clamp(2.2rem,6vw,4.4rem)]"
            >
              Tres ideas para abrir sin complicarte.
            </h2>
            <Script tono="crema" className="mt-5">
              lo que ya tienes en la cocina
            </Script>
          </div>

          {/* Las dos botellas juntas y pequeñas, a un lado. */}
          <div
            data-revelar
            className="flex items-end justify-center gap-1 md:justify-end md:gap-0"
          >
            <div className="relative w-[70px] md:w-[86px]">
              <div className="rotate-[-7deg]">
                <Image
                  src="/bottle/bottle-isabella.webp"
                  alt="Botella de Isabella Tinto de SENSORIAL"
                  width={584}
                  height={2203}
                  loading="lazy"
                  sizes="90px"
                  className="h-auto w-full"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 h-2 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-md"
              />
            </div>
            <div className="relative w-[70px] md:w-[86px]">
              <div className="rotate-[6deg]">
                <Image
                  src="/bottle/bottle-jamaica.webp"
                  alt="Botella de Jengibre Flor de Jamaica de SENSORIAL"
                  width={589}
                  height={2110}
                  loading="lazy"
                  sizes="90px"
                  className="h-auto w-full"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 h-2 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-md"
              />
            </div>
          </div>
        </header>

        <div className="mt-14 grid gap-8 md:mt-20 md:grid-cols-3 md:gap-8">
          {MARIDAJES.map((idea) => (
            <article
              key={idea.numero}
              data-revelar
              className="relative"
            >
              <div
                data-tarjeta-maridaje
                className="tarjeta-nota overflow-hidden"
              >
                {/* Fotografía orgánica de apoyo: [completar] reemplazar. */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <FondoOrganico
                    src={idea.imagen.src}
                    alt={idea.imagen.alt}
                    className="inset-0"
                    tono={idea.tono}
                    opacidad={0.9}
                    desenfoque={7}
                    escala={2.8}
                    mascara="linear-gradient(to bottom, transparent 0%, black 16%, black 68%, transparent 100%)"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-3 font-titulo text-[1.6rem] leading-none text-crema/80"
                  >
                    {idea.numero}
                  </span>
                </div>

                <div className="p-4 md:p-5">
                  <h3 className="font-titulo text-[1.45rem] leading-tight text-crema">
                    {idea.titulo}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-crema/70 md:text-[15px]">
                    {idea.texto}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
