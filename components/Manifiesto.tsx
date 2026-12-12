"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { MANIFIESTO } from "@/lib/contenido";

const PALABRAS = MANIFIESTO.split(" ");

/** Manifiesto que se revela palabra por palabra con el scroll. */
export function Manifiesto() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const movimientoReducido = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (movimientoReducido) {
        gsap.set("[data-palabra]", { opacity: 1 });
        gsap.set("[data-manifiesto-linea]", { scaleX: 1 });
        return;
      }

      gsap.fromTo(
        "[data-palabra]",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 78%",
            end: "bottom 66%",
            scrub: 0.5,
          },
        },
      );

      gsap.fromTo(
        "[data-manifiesto-linea]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 82%",
            end: "bottom 70%",
            scrub: 0.5,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="manifiesto"
      className="relative overflow-hidden bg-negro py-[18svh] md:py-[22svh]"
    >
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="flex items-center gap-4">
          <span
            data-manifiesto-linea
            aria-hidden="true"
            className="block h-px w-12 origin-left bg-cobre/70"
          />
          <p className="etiqueta text-cobre">Manifiesto</p>
        </div>

        <h2
          aria-label={MANIFIESTO}
          className="titulo mt-8 text-[clamp(1.9rem,5.2vw,4rem)] leading-[1.12] md:mt-10"
        >
          {PALABRAS.map((palabra, indice) => (
            <span key={`${palabra}-${indice}`}>
              <span data-palabra aria-hidden="true" className="inline-block">
                {palabra}
              </span>{" "}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
