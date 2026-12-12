"use client";

import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Revelado único de toda la página: máscara hacia arriba + fundido, 1s con
 * ease suave. Cualquier elemento marcado con `[data-revelar]` entra así, sin
 * variar de estilo entre secciones.
 *
 * Con `prefers-reduced-motion` los elementos aparecen sin animación.
 */
export function useReveladoGlobal() {
  useGSAP(() => {
    const elementos = gsap.utils.toArray<HTMLElement>("[data-revelar]");

    if (elementos.length === 0) return;

    const movimientoReducido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (movimientoReducido) {
      gsap.set(elementos, {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        y: 0,
      });
      return;
    }

    elementos.forEach((elemento) => {
      gsap.fromTo(
        elemento,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          opacity: 0,
          y: 28,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: elemento,
            start: "top 90%",
            once: true,
          },
        },
      );
    });
  }, []);
}
