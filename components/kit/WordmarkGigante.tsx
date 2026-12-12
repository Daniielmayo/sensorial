"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRef } from "react";

import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";

type WordmarkGiganteProps = {
  texto: string;
  /** Crema o cobre: nunca blanco puro. */
  tono?: "crema" | "cobre";
  opacidad?: number;
  /** Posición y tamaño; la sección decide dónde vive la palabra. */
  className?: string;
  /** Tamaño tipográfico completo, para ajustar por sección. */
  tamano?: string;
  /** Recorrido horizontal del parallax, en porcentaje del ancho propio. */
  parallax?: number;
  /** Desenfoque en px; el age gate lo usa para que la palabra quede atrás. */
  desenfoque?: number;
  children?: ReactNode;
};

/**
 * Palabra gigante detrás del contenido, con parallax horizontal propio.
 *
 * El parallax se aplica sobre el `span` interno para que el contenedor pueda
 * recortar (footer) o desplazar sin pelear con el transform de GSAP.
 */
export function WordmarkGigante({
  texto,
  tono = "crema",
  opacidad = 0.08,
  className,
  tamano = "clamp(4.5rem, 26vw, 22rem)",
  parallax = 4,
  desenfoque = 0,
}: WordmarkGiganteProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const palabra = ref.current;
      if (!palabra) return;
      if (parallax === 0) return;

      const mm = gsap.matchMedia();

      // Con movimiento reducido la palabra queda quieta.
      mm.add({ normal: "(prefers-reduced-motion: no-preference)" }, () => {
        gsap.fromTo(
          palabra,
          { xPercent: -parallax },
          {
            xPercent: parallax,
            ease: "none",
            scrollTrigger: {
              trigger: palabra.closest("section") ?? palabra,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.4,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [parallax] },
  );

  const estilo: CSSProperties = {
    fontSize: tamano,
    color: tono === "cobre" ? "var(--cobre)" : "var(--crema)",
    opacity: opacidad,
    filter: desenfoque > 0 ? `blur(${desenfoque}px)` : undefined,
  };

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute select-none", className)}
    >
      <span
        ref={ref}
        className="wordmark-gigante block whitespace-nowrap font-titulo leading-[0.78] tracking-[-0.045em]"
        style={estilo}
      >
        {texto}
      </span>
    </div>
  );
}
