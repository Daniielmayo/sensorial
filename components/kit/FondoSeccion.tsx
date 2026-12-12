import { cn } from "@/lib/cn";
import { gradiente, halo, type Fondo } from "@/lib/estetica";

type FondoSeccionProps = {
  fondo: Fondo;
  /** Posición del halo radial; `null` lo desactiva. */
  posicionHalo?: string | null;
  className?: string;
};

/**
 * Capa de fondo de cada sección: degradado continuo + halo radial.
 * Va siempre por detrás del wordmark y del contenido.
 */
export function FondoSeccion({
  fondo,
  posicionHalo = "50% 60%",
  className,
}: FondoSeccionProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
      style={{ background: gradiente(fondo) }}
    >
      {posicionHalo ? (
        <div
          className="absolute inset-0"
          style={{
            background: halo(fondo, posicionHalo),
            // El halo se difumina en los bordes para no romper la continuidad
            // de color entre secciones.
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
          }}
        />
      ) : null}
    </div>
  );
}
