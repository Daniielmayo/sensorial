import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type MicrotextoProps = {
  children: ReactNode;
  /** Esquina o posición exacta dentro de la sección. */
  className?: string;
  tono?: "crema" | "cobre" | "tenue";
  /** Algunos microtextos sí aportan información y deben leerse. */
  decorativo?: boolean;
};

const TONOS = {
  crema: "text-crema/70",
  cobre: "text-cobre",
  tenue: "text-crema/40",
} as const;

/** Etiqueta pequeña de esquina, misma forma en toda la página. */
export function Microtexto({
  children,
  className,
  tono = "crema",
  decorativo = true,
}: MicrotextoProps) {
  return (
    <p
      aria-hidden={decorativo || undefined}
      className={cn(
        "microtexto pointer-events-none absolute z-20",
        TONOS[tono],
        className,
      )}
    >
      {children}
    </p>
  );
}
