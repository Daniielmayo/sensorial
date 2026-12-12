"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";

type ArmaTuMesaProps = {
  maridaje: readonly string[];
  paleta: "vino" | "coral";
  onSeleccionar?: (plato: string) => void;
};

/**
 * Muestra los 5 maridajes reales del brochure sin texto inventado.
 */
export function ArmaTuMesa({
  maridaje,
  paleta,
  onSeleccionar,
}: ArmaTuMesaProps) {
  const [activo, setActivo] = useState<string>(maridaje[0] ?? "");

  const acentoBorde =
    paleta === "coral" ? "border-coral bg-coral/20" : "border-cobre bg-vino/45";

  function elegir(plato: string) {
    setActivo(plato);
    onSeleccionar?.(plato);
  }

  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-[0.22em] text-cobre">Maridaje</p>

      <div className="flex flex-wrap gap-2">
        {maridaje.map((plato) => {
          const seleccionado = plato === activo;
          return (
            <button
              key={plato}
              type="button"
              onClick={() => elegir(plato)}
              aria-pressed={seleccionado}
              className={cn(
                "min-h-[44px] rounded-full border px-4 py-2 text-left text-xs leading-snug transition-colors",
                seleccionado
                  ? cn(acentoBorde, "text-crema")
                  : "border-crema/20 bg-negro/25 text-crema/80 hover:border-crema/45 hover:text-crema",
              )}
            >
              {plato}
            </button>
          );
        })}
      </div>
    </div>
  );
}
