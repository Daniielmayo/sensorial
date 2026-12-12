"use client";

import Image from "next/image";
import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { Logo } from "./Logo";
import { RedNodos } from "./RedNodos";

/** Hero de 100svh: red de nodos dibujada y botellas que entran desde abajo. */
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
            gsap.set(
              [
                "[data-hero-logo]",
                "[data-hero-linea]",
                "[data-hero-sub]",
                "[data-hero-botella]",
                "[data-hero-cue]",
              ],
              { opacity: 1, x: 0, y: 0 },
            );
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
              "[data-hero-logo]",
              { opacity: 0, y: -12 },
              { opacity: 1, y: 0, duration: 0.8 },
              0.1,
            )
            .fromTo(
              "[data-hero-linea]",
              { opacity: 0, y: 34 },
              { opacity: 1, y: 0, duration: 1, stagger: 0.12 },
              0.3,
            )
            .fromTo(
              "[data-hero-sub]",
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.9 },
              0.65,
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
              0.4,
            )
            .fromTo(
              "[data-hero-sombra]",
              { opacity: 0, scaleX: 0.5 },
              { opacity: 0.7, scaleX: 1, duration: 1.2, stagger: 0.14 },
              0.5,
            )
            .fromTo(
              "[data-hero-cue]",
              { opacity: 0 },
              { opacity: 1, duration: 0.8 },
              1.15,
            );

          gsap.to("[data-hero-cue-linea]", {
            scaleY: 0.35,
            transformOrigin: "top",
            repeat: -1,
            yoyo: true,
            duration: 1.6,
            ease: "sine.inOut",
            delay: 1.6,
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
      className="relative isolate flex h-[100svh] min-h-[620px] flex-col overflow-hidden bg-negro"
    >
      {/* Fondo: resplandor de vino y red de nodos. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 78%, rgba(106,16,47,0.32) 0%, rgba(14,11,10,0) 58%), radial-gradient(ellipse at 50% 10%, rgba(189,97,42,0.08) 0%, rgba(14,11,10,0) 55%)",
        }}
      />
      <RedNodos className="absolute inset-0 -z-10 h-full w-full opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_72%)]" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col px-5 pt-6 md:px-10 md:pt-8">
        <header
          data-hero-logo
          className="flex items-center justify-center md:justify-start"
        >
          <Logo tamano={34} />
        </header>

        <div className="mt-[7svh] text-center md:mt-[9svh]">
          <p className="etiqueta text-[10px] tracking-[0.22em] text-cobre md:text-[11px] md:tracking-[0.3em]">
            Vino artesanal · Medellín
            <span className="hidden sm:inline"> · Desde 2020</span>
          </p>

          <h1 className="titulo mt-5 md:mt-7">
            <span data-hero-linea className="block">
              Cada copa es un viaje
            </span>
            <span data-hero-linea className="block text-crema/85">
              hacia tus sentidos.
            </span>
          </h1>

          <p
            data-hero-sub
            className="mx-auto mt-6 max-w-xs text-[15px] leading-relaxed text-crema/70 md:max-w-md md:text-base"
          >
            Un vino artesanal de Medellín, hecho para compartir sin prisa.
          </p>
        </div>

        {/* Botellas del hero con su sombra elíptica. */}
        <div className="mt-auto flex w-full items-end justify-center pb-[8svh] md:pb-[7svh]">
          <div
            data-hero-botella
            className="relative -mr-7 md:-mr-10"
          >
            <div className="rotate-[-5deg]">
              <Image
                src="/botella-isabella.webp"
                alt="Botella de Isabella Tinto de SENSORIAL"
                width={800}
                height={2000}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 40vw, 180px"
                className="h-[40svh] w-auto max-w-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)] md:h-[46svh]"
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
                src="/botella-jengibre.webp"
                alt="Botella de Jengibre Flor de Jamaica de SENSORIAL"
                width={800}
                height={2000}
                loading="eager"
                sizes="(max-width: 767px) 40vw, 180px"
                className="h-[40svh] w-auto max-w-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)] md:h-[46svh]"
              />
            </div>
            <div
              data-hero-sombra
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 h-2 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/75 blur-lg md:-bottom-3 md:h-3"
            />
          </div>
        </div>
      </div>

      {/* Indicador de scroll. */}
      <div
        data-hero-cue
        aria-hidden="true"
        className="absolute bottom-5 right-5 z-10 flex flex-col items-end gap-2 md:right-8"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-crema/45">
          Desliza
        </span>
        <span
          data-hero-cue-linea
          className="block h-8 w-px origin-top bg-cobre/70"
        />
      </div>
    </section>
  );
}
