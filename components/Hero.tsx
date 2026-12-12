"use client";

import Image from "next/image";
import { useRef } from "react";

import { PALABRAS } from "@/lib/contenido";
import { FONDOS } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { Destello } from "./kit/Destello";
import { FondoSeccion } from "./kit/FondoSeccion";
import { Microtexto } from "./kit/Microtexto";
import { Pildora } from "./kit/Pildora";
import { Rayos } from "./kit/Rayos";
import { Script } from "./kit/Script";
import { WordmarkGigante } from "./kit/WordmarkGigante";
import { Logo } from "./Logo";
import { RedNodos } from "./RedNodos";

/**
 * Hero de 100svh.
 *
 * Capas: degradado de marca, red de nodos, palabra gigante SENSORIAL, rayos,
 * botellas superpuestas con su sombra y destello de vidrio. Las botellas quedan
 * delante de la palabra para sostener la profundidad; el texto de lectura vive
 * sobre un velo oscuro para mantener el contraste.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          movil: "(max-width: 767px)",
          escritorio: "(min-width: 768px)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const condiciones = contexto.conditions as {
            movil: boolean;
            escritorio: boolean;
            reducido: boolean;
          };

          const lineas = gsap.utils.toArray<SVGPathElement>(
            "[data-red-nodos] path",
            ref.current,
          );
          const nodos = gsap.utils.toArray<SVGCircleElement>(
            "[data-nodo]",
            ref.current,
          );

          // Versión estática: red completa, botellas visibles, sin animación.
          if (condiciones.reducido) {
            gsap.set(lineas, { strokeDasharray: "none", strokeDashoffset: 0 });
            gsap.set(nodos, { opacity: 1, scale: 1 });
            gsap.set("[data-hero-botella]", { opacity: 1, yPercent: 0, rotation: 0 });
            gsap.set("[data-hero-sombra]", { opacity: 0.7, scaleX: 1 });
            return;
          }

          gsap.set(lineas, { strokeDasharray: 1, strokeDashoffset: 1 });
          gsap.set(nodos, {
            opacity: 0,
            scale: 0,
            transformOrigin: "center",
            transformBox: "fill-box",
          });

          const linea = gsap.timeline({
            defaults: { ease: "power3.out" },
          });

          linea
            .to(
              lineas,
              {
                strokeDashoffset: 0,
                duration: 1.6,
                stagger: 0.012,
                ease: "power2.inOut",
              },
              0,
            )
            .to(
              nodos,
              {
                opacity: 1,
                scale: 1,
                duration: 0.8,
                stagger: 0.015,
                ease: "power2.out",
              },
              0.25,
            )
            .fromTo(
              "[data-hero-botella]",
              {
                opacity: 0,
                yPercent: 34,
                rotation: condiciones.movil ? 5 : 7,
              },
              {
                opacity: 1,
                yPercent: 0,
                rotation: 0,
                duration: 1.4,
                stagger: 0.14,
                ease: "power4.out",
              },
              0.35,
            )
            .fromTo(
              "[data-hero-sombra]",
              { opacity: 0, scaleX: 0.5 },
              { opacity: 0.7, scaleX: 1, duration: 1.2, stagger: 0.14 },
              0.45,
            );

          // Deriva lenta del destello sobre el vidrio.
          gsap.to("[data-hero-destello]", {
            opacity: 0.5,
            scale: 1.1,
            transformOrigin: "center",
            repeat: -1,
            yoyo: true,
            duration: 2.6,
            ease: "sine.inOut",
            delay: 1.4,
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
      id="inicio"
      className="relative isolate flex h-[100svh] min-h-[620px] flex-col overflow-clip"
      style={{ ["--acento" as string]: FONDOS.hero.acento }}
    >
      <FondoSeccion fondo={FONDOS.hero} posicionHalo="50% 82%" />
      <RedNodos className="absolute inset-0 -z-10 h-full w-full opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_72%)]" />

      {/* Palabra gigante: las botellas se superponen a su mitad inferior. */}
      <WordmarkGigante
        texto={PALABRAS.hero}
        className="left-1/2 top-[46%] w-[108vw] -translate-x-1/2 -translate-y-1/2 text-center"
        tamano="clamp(4.2rem, 23vw, 17rem)"
        opacidad={0.13}
        tono="crema"
        parallax={3}
      />

      <Rayos intensidad={0.85} angulo={-16} cantidad={4} color="rgba(189, 97, 42, 0.2)" />

      {/* Microtextos de esquina. */}
      <Microtexto className="left-5 top-6 md:left-8 md:top-8">
        Vino artesanal
      </Microtexto>
      <Microtexto className="right-5 top-6 text-right md:right-8 md:top-8">
        Medellín · desde {`2020`}
      </Microtexto>
      <Microtexto className="bottom-6 left-5 hidden md:block md:left-8 md:bottom-8">
        Isabella Tinto · Jengibre
      </Microtexto>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col px-5 pt-12 md:px-10 md:pt-16">
        <header className="flex items-center justify-between gap-6">
          <Logo tamano={34} />

          {/* Navegación en píldora: solo desktop para no competir con el CTA móvil. */}
          <nav aria-label="Secciones" className="hidden items-center gap-2 md:flex">
            <Pildora href="#isabella-tinto" className="text-[10px]">
              Los vinos
            </Pildora>
            <Pildora href="#maridaje" className="text-[10px]">
              Maridaje
            </Pildora>
            <Pildora href="#contacto" className="text-[10px]">
              Contacto
            </Pildora>
          </nav>
        </header>

        <div className="mt-[3svh] text-center md:mt-[4svh]">
          <Script tono="cobre" className="mb-3">
            el arte de cada copa
          </Script>

          <h1
            data-revelar
            className="titulo mx-auto max-w-[16ch] text-[clamp(2.4rem,8.6vw,5.4rem)]"
          >
            <span className="block">Cada copa es un viaje</span>
            <span className="block text-crema/85">hacia tus sentidos.</span>
          </h1>

          <p
            data-revelar
            className="mx-auto mt-4 max-w-xs text-[15px] leading-relaxed text-crema/70 md:mt-6 md:max-w-md md:text-base"
          >
            Un vino artesanal de Medellín, hecho para compartir sin prisa.
          </p>

          <Pildora href="#isabella-tinto" variante="contorno" className="mt-5 md:hidden">
            Descubrir los vinos
          </Pildora>
        </div>

        {/* Botellas del hero con su sombra elíptica y el destello del vidrio. */}
        <div className="relative mt-auto flex w-full items-end justify-center pb-[4svh] md:pb-[5svh]">
          <div data-hero-botella className="relative -mr-7 md:-mr-10">
            <div className="rotate-[-5deg]">
              <Image
                src="/bottle/bottle-isabella.webp"
                alt="Botella de Isabella Tinto de SENSORIAL"
                width={584}
                height={2203}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 40vw, 180px"
                className="h-[clamp(180px,30svh,340px)] w-auto max-w-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)] md:h-[clamp(300px,40svh,430px)]"
              />
            </div>
            <div
              data-hero-sombra
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 h-2 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/75 blur-lg md:-bottom-3 md:h-3"
            />
          </div>

          <div data-hero-botella className="relative">
            <div className="rotate-[4deg]">
              <Image
                src="/bottle/bottle-jamaica.webp"
                alt="Botella de Jengibre Flor de Jamaica de SENSORIAL"
                width={589}
                height={2110}
                loading="eager"
                sizes="(max-width: 767px) 40vw, 180px"
                className="h-[clamp(180px,30svh,340px)] w-auto max-w-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)] md:h-[clamp(300px,40svh,430px)]"
              />
            </div>
            <div
              data-hero-sombra
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 h-2 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/75 blur-lg md:-bottom-3 md:h-3"
            />
            {/* Destello sobre el hombro de la botella. */}
            <span data-hero-destello className="absolute right-[16%] top-[13%] z-20 hidden md:block">
              <Destello tamano={26} className="relative" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
