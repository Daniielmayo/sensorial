"use client";

import { useState, type ReactNode } from "react";

import { cn } from "@/lib/cn";

export type ItemAcordeon = {
  id: string;
  titulo: string;
  contenido: ReactNode;
};

type AcordeonMovilProps = {
  items: readonly ItemAcordeon[];
  /** Id abierto por defecto; pasar `null` para iniciar todo colapsado. */
  inicialAbierto?: string | null;
  className?: string;
};

/**
 * Acordeón animado con transición suave de altura (grid-template-rows 0fr -> 1fr)
 * y opacidad. Diseñado para compactar bloques informativos en móvil sin perder contenido.
 */
export function AcordeonMovil({
  items,
  inicialAbierto,
  className,
}: AcordeonMovilProps) {
  const [abiertoId, setAbiertoId] = useState<string | null>(
    inicialAbierto !== undefined ? inicialAbierto : (items[0]?.id ?? null),
  );

  return (
    <div
      className={cn(
        "divide-y divide-crema/15 border-y border-crema/15",
        className,
      )}
    >
      {items.map((item) => {
        const abierto = item.id === abiertoId;
        const panelId = `acordeon-panel-${item.id}`;
        const botonId = `acordeon-btn-${item.id}`;

        return (
          <div key={item.id}>
            <button
              id={botonId}
              type="button"
              aria-expanded={abierto}
              aria-controls={panelId}
              onClick={() => setAbiertoId(abierto ? null : item.id)}
              className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3 text-left transition-colors"
            >
              <span
                className={cn(
                  "font-titulo text-lg transition-colors duration-300 sm:text-xl",
                  abierto ? "text-cobre" : "text-crema",
                )}
              >
                {item.titulo}
              </span>

              {/* Indicador + / − minimalista animado */}
              <span
                aria-hidden="true"
                className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-crema/25 text-crema/80"
              >
                <span className="h-[1.5px] w-3 bg-current" />
                <span
                  className={cn(
                    "absolute h-3 w-[1.5px] bg-current transition-transform duration-300",
                    abierto ? "scale-y-0" : "scale-y-100",
                  )}
                />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={botonId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                abierto
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-4 pr-6 text-sm leading-relaxed text-crema/85">
                  {item.contenido}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
