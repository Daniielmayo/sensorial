import Image from "next/image";

import { cn } from "@/lib/cn";

type FondoOrganicoProps = {
  src: string;
  /** Vacío por defecto: la capa es decorativa. */
  alt?: string;
  className?: string;
  /** Tinte de la sección para fundir la fotografía con el degradado. */
  tono?: string;
  opacidad?: number;
  desenfoque?: number;
  /** Acercamiento del recorte: permite leer el elemento orgánico. */
  escala?: number;
  /** Máscara que disuelve la franja en el fondo. */
  mascara?: string;
};

/**
 * Franja de fotografía orgánica fundida con el fondo de la sección.
 * Usa `mask-image` para que no exista un borde duro entre foto y color.
 */
export function FondoOrganico({
  src,
  alt = "",
  className,
  tono = "rgba(14, 11, 10, 0.55)",
  opacidad = 0.45,
  desenfoque = 14,
  escala = 1.18,
  mascara = "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)",
}: FondoOrganicoProps) {
  return (
    <div
      aria-hidden={alt === "" || undefined}
      className={cn("pointer-events-none absolute overflow-hidden", className)}
      style={{
        opacity: opacidad,
        maskImage: mascara,
        WebkitMaskImage: mascara,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
        style={{
          filter: `blur(${desenfoque}px) saturate(0.85)`,
          transform: `scale(${escala})`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${tono} 0%, rgba(14, 11, 10, 0) 55%, ${tono} 100%)`,
        }}
      />
    </div>
  );
}
