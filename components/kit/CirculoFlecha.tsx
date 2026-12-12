import { cn } from "@/lib/cn";

type CirculoFlechaProps = {
  /** Hacia dónde apunta la flecha. */
  direccion?: "derecha" | "diagonal" | "arriba";
  tamano?: number;
  className?: string;
};

const ROTACION = {
  derecha: 0,
  diagonal: -45,
  arriba: -90,
} as const;

/** Disco de borde fino con flecha; acompaña siempre a una Pildora. */
export function CirculoFlecha({
  direccion = "diagonal",
  tamano = 44,
  className,
}: CirculoFlechaProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("circulo-flecha shrink-0", className)}
      style={{ width: tamano, height: tamano }}
    >
      <svg
        viewBox="0 0 24 24"
        width={tamano * 0.42}
        height={tamano * 0.42}
        fill="none"
        style={{ transform: `rotate(${ROTACION[direccion]}deg)` }}
      >
        <path
          d="M4 12h15M13 6l6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
