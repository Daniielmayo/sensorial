"use client";

import { useEffect } from "react";

/**
 * Muestreo barato de rendimiento en móvil.
 *
 * Mide FPS durante ~0.9s después de que la página se asentó y, si el promedio
 * baja de 50, marca `data-rendimiento="bajo"` en <html>. El CSS se encarga de
 * atenuar grano, rayos y flotantes sin apagar la identidad de la página.
 */
export function useRendimiento() {
  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let frames = 0;
    let inicio = 0;

    const medir = (tiempo: number) => {
      if (inicio === 0) inicio = tiempo;
      frames += 1;

      const delta = tiempo - inicio;

      if (delta >= 900) {
        const fps = (frames * 1000) / delta;
        if (fps < 50) {
          document.documentElement.dataset.rendimiento = "bajo";
        }
        return;
      }

      raf = requestAnimationFrame(medir);
    };

    const retraso = window.setTimeout(() => {
      raf = requestAnimationFrame(medir);
    }, 1600);

    return () => {
      window.clearTimeout(retraso);
      cancelAnimationFrame(raf);
    };
  }, []);
}
