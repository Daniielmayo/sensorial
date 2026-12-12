"use client";

import Image from "next/image";
import { useRef } from "react";

import { HERO_DATA, VINOS } from "@/data/sensorial";
import { FONDOS_SECCION } from "@/lib/estetica";
import { gsap, useGSAP } from "@/lib/gsap";
import { Microtexto } from "./kit/Microtexto";
import { PuenteSeccion } from "./kit/PuenteSeccion";

/**
 * 1. HERO.
 * - Tipografía única enorme de lado a lado (SENSORIAL) detrás de las botellas.
 * - Entrada orgánica: cada botella sube con una leve inclinación que se asienta.
 * - Scroll con parallax por capas: wordmark, botellas y sombra a distinta velocidad.
 *
 * Cada botella usa tres capas anidadas para que las animaciones no se pisen:
 * parallax (scroll) > entrada (GSAP) > flotación (CSS).
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Entrada orgánica: suben desde abajo, giradas, y se asientan con suavidad.
        const entrada = gsap.timeline({ defaults: { ease: "expo.out" } });

        entrada
          .fromTo(
            "[data-hero-wordmark]",
            { opacity: 0, yPercent: 12 },
            { opacity: 1, yPercent: 0, duration: 1.6 },
            0,
          )
          .fromTo(
            "[data-hero-entrada='jengibre']",
            { opacity: 0, yPercent: 45, rotation: -9, scale: 0.92 },
            { opacity: 1, yPercent: 0, rotation: 0, scale: 1, duration: 1.8 },
            0.25,
          )
          .fromTo(
            "[data-hero-entrada='isabella']",
            { opacity: 0, yPercent: 50, rotation: 8, scale: 0.92 },
            { opacity: 1, yPercent: 0, rotation: 0, scale: 1, duration: 1.8 },
            0.45,
          )
          .fromTo(
            "[data-hero-sombra]",
            { opacity: 0, scaleX: 0.4 },
            { opacity: 1, scaleX: 1, duration: 1.6, ease: "power3.out" },
            0.6,
          )
          .fromTo(
            "[data-hero-esquina]",
            { opacity: 0 },
            { opacity: 1, duration: 1.2, stagger: 0.08, ease: "power2.out" },
            0.9,
          );

        // Parallax por capas al hacer scroll.
        const parallax = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        parallax
          .to("[data-hero-capa='wordmark']", { yPercent: 28, ease: "none" }, 0)
          .to(
            "[data-hero-capa='jengibre']",
            { yPercent: -18, rotation: -3, ease: "none" },
            0,
          )
          .to(
            "[data-hero-capa='isabella']",
            { yPercent: -32, rotation: 2, ease: "none" },
            0,
          )
          .to(
            "[data-hero-capa='sombra']",
            { opacity: 0, scaleX: 0.6, ease: "none" },
            0,
          )
          .to("[data-hero-capa='esquinas']", { opacity: 0, ease: "none" }, 0);
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      id="hero"
      ref={ref}
      className="seccion flex min-h-svh flex-col justify-between px-5 py-6 md:px-10 md:py-8"
      style={{ background: FONDOS_SECCION.hero.background }}
    >
      {/* Una sola luz de estudio direccional desde arriba a la izquierda */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 58% at 28% 22%, rgba(232, 221, 204, 0.14) 0%, rgba(106, 16, 47, 0.08) 42%, rgba(14, 11, 10, 0) 74%)",
        }}
      />

      {/* Esquinas superiores */}
      <div
        data-hero-capa="esquinas"
        className="relative z-20 flex items-start justify-between text-crema/60"
      >
        <div data-hero-esquina>
          <Microtexto className="static whitespace-pre-line text-left">
            {HERO_DATA.esquinaSupIzq}
          </Microtexto>
        </div>
        <div data-hero-esquina>
          <Microtexto className="static whitespace-pre-line text-right">
            {HERO_DATA.esquinaSupDer}
          </Microtexto>
        </div>
      </div>

      {/* Escena central */}
      <div className="relative z-10 flex flex-1 items-center justify-center">
        <div data-hero-capa="wordmark" className="will-change-transform">
          <h1
            data-hero-wordmark
            aria-label={`${HERO_DATA.wordmark}: ${HERO_DATA.titulo}`}
            className="pointer-events-none select-none whitespace-nowrap text-center font-titulo text-[16.4vw] leading-none tracking-[-0.04em] text-crema/90 md:text-[15.2vw]"
          >
            {HERO_DATA.wordmark}
          </h1>
        </div>

        {/* Botellas encima del título */}
        <div className="absolute z-20 flex flex-col items-center">
          <div className="flex items-end justify-center">
            {/* Jengibre y Flor de Jamaica */}
            <div
              data-hero-capa="jengibre"
              className="relative -mr-5 mb-1 will-change-transform md:-mr-7"
            >
              <div
                data-hero-entrada="jengibre"
                className="origin-bottom will-change-transform"
              >
                <div
                  className="flotar-suave relative h-[46svh] w-[132px] sm:w-[155px] md:h-[52svh] md:w-[185px]"
                  style={{ animationDelay: "-3s" }}
                >
                  <Image
                    src={VINOS.jengibre.imagen.src}
                    alt={VINOS.jengibre.imagen.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 155px, 185px"
                    className="object-contain object-bottom drop-shadow-[0_24px_38px_rgba(0,0,0,0.75)]"
                  />
                </div>
              </div>
            </div>

            {/* Isabella Tinto */}
            <div
              data-hero-capa="isabella"
              className="relative z-10 -ml-3 will-change-transform md:-ml-5"
            >
              <div
                data-hero-entrada="isabella"
                className="origin-bottom will-change-transform"
              >
                <div className="flotar-suave relative h-[51svh] w-[148px] sm:w-[170px] md:h-[58svh] md:w-[205px]">
                  <Image
                    src={VINOS.isabella.imagen.src}
                    alt={VINOS.isabella.imagen.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 170px, 205px"
                    className="object-contain object-bottom drop-shadow-[0_28px_42px_rgba(0,0,0,0.82)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sombra real en el piso */}
          <div data-hero-capa="sombra" className="will-change-transform">
            <div
              data-hero-sombra
              aria-hidden="true"
              className="mt-1 h-4 w-44 rounded-full bg-negro/95 blur-md md:w-56"
              style={{ boxShadow: "0 8px 26px rgba(0, 0, 0, 0.9)" }}
            />
          </div>
        </div>
      </div>

      {/* Esquinas inferiores (espacio libre sobre la barra flotante y safe-area) */}
      <div
        data-hero-capa="esquinas"
        className="relative z-20 flex items-end justify-between pb-20 text-crema/60 md:pb-10"
      >
        <div data-hero-esquina>
          <Microtexto className="static whitespace-pre-line text-left">
            {HERO_DATA.esquinaInfIzq}
          </Microtexto>
        </div>
        <div data-hero-esquina>
          <Microtexto className="static whitespace-pre-line text-right">
            {HERO_DATA.esquinaInfDer}
          </Microtexto>
        </div>
      </div>

      <PuenteSeccion color="rgba(189, 97, 42, 0.08)" />
    </section>
  );
}
