"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Revela con un fade + desplazamiento los elementos marcados con [data-revelar]
 * dentro del contenedor que retorna el hook.
 *
 * Con prefers-reduced-motion los elementos aparecen sin animación.
 */
export function useRevelarAlScroll<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const elementos = gsap.utils.toArray<HTMLElement>(
        "[data-revelar]",
        ref.current,
      );

      if (elementos.length === 0) return;

      const movimientoReducido = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (movimientoReducido) {
        gsap.set(elementos, { opacity: 1, y: 0 });
        return;
      }

      elementos.forEach((elemento) => {
        gsap.fromTo(
          elemento,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: elemento,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return ref;
}
