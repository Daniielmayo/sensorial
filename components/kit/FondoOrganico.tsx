import Image from "next/image";

import { cn } from "@/lib/cn";

type FondoOrganicoProps = {
  src: string;
  alt?: string;
  className?: string;
  /** Modo de fusión con el fondo de la sección. */
  mezcla?: "soft-light" | "luminosity";
  opacidad?: number;
  escala?: number;
  /** Máscara elíptica por los 4 lados para evitar cualquier borde recto. */
  mascara?: string;
  /** Props legacy opcionales para compatibilidad de tipos. */
  tono?: string;
  desenfoque?: number;
};

const MASCARA_CUATRO_LADOS =
  "radial-gradient(ellipse 52% 52% at 50% 50%, black 22%, rgba(0, 0, 0, 0.45) 48%, transparent 74%)";

/**
 * Capa fotográfica orgánica fundida por los cuatro lados con `mask-image`
 * elíptica y `mix-blend-mode: soft-light` o `luminosity`, sin bordes rectos.
 */
export function FondoOrganico({
  src,
  alt = "",
  className,
  mezcla = "soft-light",
  opacidad = 0.3,
  escala = 1.08,
  mascara = MASCARA_CUATRO_LADOS,
}: FondoOrganicoProps) {
  return (
    <div
      aria-hidden={alt === "" || undefined}
      className={cn("pointer-events-none absolute", className)}
      style={{
        opacity: opacidad,
        mixBlendMode: mezcla,
        maskImage: mascara,
        WebkitMaskImage: mascara,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="85vw"
        className="object-contain"
        style={{
          transform: `scale(${escala})`,
        }}
      />
    </div>
  );
}
