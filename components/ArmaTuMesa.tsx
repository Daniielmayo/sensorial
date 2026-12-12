import { Fragment } from "react";

import { cn } from "@/lib/cn";

type ArmaTuMesaProps = {
  maridaje: readonly string[];
  paleta: "vino" | "coral";
  onSeleccionar?: (plato: string) => void;
};

/**
 * Muestra los 5 maridajes reales del brochure en formato editorial compacto,
 * tipo carta de sommelier, sin tags ni pastillas.
 */
export function ArmaTuMesa({ maridaje, paleta }: ArmaTuMesaProps) {
  const colorSeparador =
    paleta === "coral" ? "text-coral/70" : "text-cobre/70";

  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-[0.22em] text-cobre">Maridaje</p>

      <p className="font-titulo text-base leading-relaxed text-crema/90 md:text-xl">
        {maridaje.map((plato, idx) => (
          <Fragment key={plato}>
            <span>{plato}</span>
            {idx < maridaje.length - 1 ? (
              <span
                aria-hidden="true"
                className={cn("mx-2 font-cuerpo text-xs", colorSeparador)}
              >
                /
              </span>
            ) : null}
          </Fragment>
        ))}
      </p>
    </div>
  );
}
