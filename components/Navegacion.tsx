"use client";

import { formatearCop } from "@/data/sensorial";
import { useCarrito } from "@/lib/carrito";
import { cn } from "@/lib/cn";

function IconoBolsa() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 8h12l-1 12H7L6 8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9 8V6a3 3 0 0 1 6 0v2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Barra única de vidrio esmerilado en la parte inferior.
 * Cuando hay productos en el carrito, resalta el botón con ícono, cantidad y subtotal.
 */
export function Navegacion() {
  const { cantidadTotal, subtotalCop, recienAgregado, abrirCarrito } =
    useCarrito();

  const tieneItems = cantidadTotal > 0;

  return (
    <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2">
      {recienAgregado && (
        <div
          role="status"
          className="whitespace-nowrap rounded-full border border-cobre/60 bg-negro/85 px-4 py-1.5 text-xs text-crema backdrop-blur-md shadow-lg"
        >
          Agregado: {recienAgregado}
        </div>
      )}

      <nav
        aria-label="Navegación principal"
        className="flex items-center gap-1 rounded-full border border-crema/15 bg-negro/70 px-2 py-1.5 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.7)]"
      >
        <a
          href="#esencia"
          className="flex min-h-[44px] items-center rounded-full px-3.5 text-xs uppercase tracking-[0.16em] text-crema/80 transition-colors hover:bg-crema/10 hover:text-crema sm:px-4"
        >
          Esencia
        </a>
        <a
          href="#carta"
          className="flex min-h-[44px] items-center rounded-full px-3.5 text-xs uppercase tracking-[0.16em] text-crema/80 transition-colors hover:bg-crema/10 hover:text-crema sm:px-4"
        >
          Carta
        </a>
        <button
          type="button"
          onClick={abrirCarrito}
          aria-label={`Ver carrito (${cantidadTotal} productos)`}
          className={cn(
            "flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-all sm:px-5",
            tieneItems
              ? "bg-cobre text-negro shadow-[0_0_24px_rgba(189,97,42,0.45)] hover:bg-crema"
              : "bg-crema text-negro hover:opacity-90",
            recienAgregado && "scale-105",
          )}
        >
          <IconoBolsa />
          {tieneItems ? (
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span>Carrito ({cantidadTotal})</span>
              <span className="hidden sm:inline opacity-80">
                {formatearCop(subtotalCop)}
              </span>
            </span>
          ) : (
            <span>Pedir</span>
          )}
        </button>
      </nav>
    </div>
  );
}
