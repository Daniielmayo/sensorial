import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type PuenteSeccionProps = {
  /** Color suave de la banda de niebla que cruza la unión. */
  color?: string;
  /** Opacidad de la banda puente (para controlar ritmo ruidoso/silencioso). */
  opacidad?: number;
  children?: ReactNode;
  className?: string;
};

/**
 * Elemento puente centrado exactamente sobre el límite entre dos secciones
 * (`top: 100%; translateY(-50%)`). Cruza la unión con una banda suave de ~40svh
 * sin usar `filter: blur` ni `overflow: hidden`.
 */
export function PuenteSeccion({
  color = "rgba(189, 97, 42, 0.08)",
  opacidad = 1,
  children,
  className,
}: PuenteSeccionProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-full z-[15] h-[40svh] -translate-y-1/2",
        className,
      )}
      style={{
        opacity: opacidad,
        background: `radial-gradient(ellipse 85% 50% at 50% 50%, ${color} 0%, rgba(14, 11, 10, 0) 72%)`,
      }}
    >
      {children}
    </div>
  );
}
