import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";

type RayosProps = {
  /** Opacidad global del grupo (recomendado 0.06 a 0.12 en el degradado). */
  intensidad?: number;
  /** Inclinación de las bandas en grados (-20° por defecto). */
  angulo?: number;
  /** Color de la luz; por defecto crema a transparente. */
  color?: string;
  /** Cantidad de bandas (3 a 4 bandas diagonales). */
  cantidad?: number;
  className?: string;
};

/**
 * Bandas diagonales de luz (-20°), de crema a transparente, blur suave (56px)
 * y deriva lenta. Puro CSS para no crear ScrollTriggers por sección.
 */
export function Rayos({
  intensidad = 1,
  angulo = -20,
  color = "rgba(232, 221, 204, 0.1)",
  cantidad = 4,
  className,
}: RayosProps) {
  const estilo = {
    opacity: intensidad,
    "--rayo-color": color,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "rayos pointer-events-none absolute inset-0 z-[2] overflow-hidden",
        className,
      )}
      style={estilo}
    >
      {Array.from({ length: cantidad }).map((_, indice) => (
        <span
          key={indice}
          className="rayo"
          style={{
            left: `${6 + indice * (76 / Math.max(cantidad, 1))}%`,
            width: `${10 + (indice % 2) * 5}%`,
            transform: `rotate(${angulo}deg)`,
            animationDelay: `${indice * 1.4}s`,
          }}
        />
      ))}
    </div>
  );
}
