import type { CSSProperties } from "react";

import { cn } from "@/lib/cn";

type RayosProps = {
  /** Opacidad global del grupo (0 a 1). */
  intensidad?: number;
  /** Inclinación de las bandas en grados. */
  angulo?: number;
  /** Color de la luz; normalmente un acento de la paleta con alfa. */
  color?: string;
  /** Cantidad de bandas. Menos bandas = sección más silenciosa. */
  cantidad?: number;
  className?: string;
};

/**
 * Bandas diagonales de luz. Es puro CSS: no crea ScrollTriggers propios y
 * queda por encima del wordmark para dar atmósfera sin tapar el texto.
 */
export function Rayos({
  intensidad = 0.9,
  angulo = -18,
  color = "rgba(189, 97, 42, 0.16)",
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
            left: `${10 + indice * (78 / Math.max(cantidad, 1))}%`,
            width: `${9 + (indice % 2) * 6}%`,
            transform: `rotate(${angulo}deg)`,
            animationDelay: `${indice * 1.1}s`,
          }}
        />
      ))}
    </div>
  );
}
