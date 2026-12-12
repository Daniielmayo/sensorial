"use client";

import { useEffect } from "react";
import Lenis from "lenis";

import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Scroll suave con Lenis sincronizado con ScrollTrigger.
 * Si el usuario pide movimiento reducido, no se inicializa y queda el scroll nativo.
 * Si Lenis falla, se conserva el scroll nativo como fallback.
 */
export function useScrollSuave() {
  useEffect(() => {
    const movimientoReducido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (movimientoReducido) return;

    let lenis: Lenis | undefined;

    const tick = (tiempo: number) => {
      lenis?.raf(tiempo * 1000);
    };

    try {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.1,
      });

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    } catch {
      lenis?.destroy();
      lenis = undefined;
    }

    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);
}
