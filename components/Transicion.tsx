"use client";

import Image from "next/image";
import { useRef } from "react";

import { PALABRAS } from "@/lib/contenido";
import { FONDOS } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { FondoOrganico } from "./kit/FondoOrganico";
import { Microtexto } from "./kit/Microtexto";
import { Rayos } from "./kit/Rayos";
import { Script } from "./kit/Script";
import { WordmarkGigante } from "./kit/WordmarkGigante";

/**
 * Transición entre capítulos.
 *
 * El fondo vira de vino a negro cálido y a un coral apagado; la palabra gigante
 * cambia de ISABELLA a JENGIBRE con un barrido de máscara y los rayos pasan de
 * cobre a coral. La botella de Isabella sale hacia arriba.
 *
 * `overflow-clip` recorta sin crear un contenedor de scroll: así el hijo
 * `sticky` sigue funcionando (con `overflow-hidden` se rompe).
 */
export function Transicion() {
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

          const capaNegra =
            seccion.querySelector<HTMLElement>("[data-capa-negra]");
          const capaCoral =
            seccion.querySelector<HTMLElement>("[data-capa-coral]");
          const botella = seccion.querySelector<HTMLElement>(
            "[data-botella-transicion]",
          );
          const sombra = seccion.querySelector<HTMLElement>(
            "[data-sombra-transicion]",
          );
          const texto = seccion.querySelector<HTMLElement>(
            "[data-transicion-texto]",
          );
          const palabraA = seccion.querySelector<HTMLElement>(
            "[data-palabra-a]",
          );
          const palabraB = seccion.querySelector<HTMLElement>(
            "[data-palabra-b]",
          );
          const rayosCoral = seccion.querySelector<HTMLElement>(
            "[data-rayos-coral]",
          );

          if (
            !capaNegra ||
            !capaCoral ||
            !botella ||
            !sombra ||
            !texto ||
            !palabraA ||
            !palabraB
          ) {
            return;
          }

          if (condiciones.reducido) {
            gsap.set(capaCoral, { opacity: 1 });
            gsap.set(texto, { opacity: 1, y: 0 });
            gsap.set(palabraA, { opacity: 0 });
            gsap.set(palabraB, { clipPath: "inset(0% 0% 0% 0%)" });
            if (rayosCoral) gsap.set(rayosCoral, { opacity: 1 });
            return;
          }

          gsap.set(palabraB, { clipPath: "inset(0% 0% 100% 0%)" });

          const linea = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: seccion,
              start: "top top",
              end: "+=80%",
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // El tramo final deja respirar la pantalla coral con el texto antes
          // de que el sticky suelte la sección.
          linea
            .to(capaNegra, { opacity: 1, duration: 0.26 }, 0)
            .to(capaCoral, { opacity: 1, duration: 0.26 }, 0.34)
            // Cambio de palabra por máscara.
            .to(
              palabraA,
              { clipPath: "inset(0% 0% 100% 0%)", duration: 0.18 },
              0.24,
            )
            .to(
              palabraB,
              { clipPath: "inset(0% 0% 0% 0%)", duration: 0.22 },
              0.26,
            )
            .fromTo(
              texto,
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.14 },
              0.5,
            )
            .fromTo(
              botella,
              { yPercent: 0, rotation: 0, opacity: 1 },
              {
                yPercent: -118,
                rotation: 7,
                opacity: 0,
                duration: 0.44,
                ease: "power1.in",
              },
              0.18,
            )
            .to(sombra, { opacity: 0, scaleX: 0.55, duration: 0.3 }, 0.3);

          if (rayosCoral) {
            linea.fromTo(
              rayosCoral,
              { opacity: 0 },
              { opacity: 1, duration: 0.26 },
              0.34,
            );
          }
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="transicion"
      aria-label="Transición entre capítulos"
      className="relative isolate h-[100svh] overflow-clip bg-[#4A0B22]"
      style={{ ["--acento" as string]: FONDOS.transicion.acento }}
    >
      <div
        data-capa-negra
        aria-hidden="true"
        className="absolute inset-0 bg-[#150D0C] opacity-0"
      />
      <div
        data-capa-coral
        aria-hidden="true"
        className="absolute inset-0 bg-[#3A1410] opacity-0"
      />

      {/* Capa orgánica que acompaña el cambio de temperatura. */}
      <FondoOrganico
        src="/flotante-jengibre.png"
        className="bottom-0 right-0 h-[70%] w-[55%]"
        tono="rgba(242, 107, 91, 0.22)"
        opacidad={0.18}
        desenfoque={40}
      />

      <Rayos
        intensidad={0.55}
        angulo={-22}
        cantidad={3}
        color="rgba(189, 97, 42, 0.18)"
      />
      <div data-rayos-coral className="absolute inset-0 opacity-0">
        <Rayos
          intensidad={0.6}
          angulo={22}
          cantidad={3}
          color="rgba(242, 107, 91, 0.18)"
        />
      </div>

      <div className="relative flex h-[100svh] items-center justify-center overflow-clip">
        {/* Palabras gigantes que se relevan por máscara. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div data-palabra-a className="absolute inset-0 flex items-center justify-center">
            <WordmarkGigante
              texto={PALABRAS.transicionA}
              className="inset-0 flex items-center justify-center"
              tamano="clamp(3rem, 15vw, 11rem)"
              opacidad={0.16}
              tono="crema"
              parallax={0}
            />
          </div>
          <div data-palabra-b className="absolute inset-0 flex items-center justify-center">
            <WordmarkGigante
              texto={PALABRAS.transicionB}
              className="inset-0 flex items-center justify-center"
              tamano="clamp(3rem, 15vw, 11rem)"
              opacidad={0.16}
              tono="cobre"
              parallax={0}
            />
          </div>
        </div>

        <div data-botella-transicion className="relative z-10">
          <Image
            src="/bottle/bottle-isabella.webp"
            alt="Botella de Isabella Tinto de SENSORIAL saliendo de escena"
            width={584}
            height={2203}
            loading="lazy"
            sizes="(max-width: 767px) 40vw, 260px"
            className="h-[56svh] w-auto object-contain md:h-[62svh]"
          />
        </div>
        <div
          data-sombra-transicion
          aria-hidden="true"
          className="absolute bottom-[18svh] left-1/2 h-4 w-[30vw] -translate-x-1/2 rounded-[50%] bg-black/70 blur-xl"
        />

        <div
          data-transicion-texto
          className="absolute bottom-[9svh] left-1/2 z-20 w-full max-w-md -translate-x-1/2 px-6 text-center"
        >
          <Script tono="coral" className="mb-2">
            ahora, algo distinto
          </Script>
          <p className="titulo text-[clamp(1.8rem,5vw,3.2rem)]">
            Dos vinos. Un mismo viaje.
          </p>
        </div>
      </div>

      <Microtexto className="left-5 top-6 md:left-8 md:top-8">
        Capítulo I → Capítulo II
      </Microtexto>
      <Microtexto className="right-5 top-6 text-right md:right-8 md:top-8">
        El viaje continúa
      </Microtexto>
    </section>
  );
}
