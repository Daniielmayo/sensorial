"use client";

import { useEffect, useState } from "react";

import {
  CONTACTO,
  construirMensajeWhatsapp,
  formatearCop,
} from "@/data/sensorial";
import { useCarrito } from "@/lib/carrito";
import { cn } from "@/lib/cn";
import { Pildora } from "./kit/Pildora";

/**
 * 8. CARRITO Y RESUMEN DE PEDIDO.
 * Panel lateral en desktop y hoja inferior en móvil.
 * Envía el pedido formateado directamente a WhatsApp (+57 310 225 2283).
 */
export function CarritoDrawer() {
  const {
    items,
    subtotalCop,
    abierto,
    cerrarCarrito,
    actualizarCantidad,
    eliminarItem,
    limpiarCarrito,
  } = useCarrito();

  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [notas, setNotas] = useState("");

  useEffect(() => {
    if (!abierto) return;
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrarCarrito();
    };
    window.addEventListener("keydown", alTecla);
    return () => window.removeEventListener("keydown", alTecla);
  }, [abierto, cerrarCarrito]);

  const enlaceWhatsapp = construirMensajeWhatsapp({
    items,
    subtotalCop,
    nombre,
    direccion,
    notas,
  });

  return (
    <div
      aria-hidden={!abierto}
      className={cn(
        "fixed inset-0 z-[80] transition-opacity duration-300",
        abierto
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0",
      )}
    >
      {/* Fondo oscuro */}
      <div
        onClick={cerrarCarrito}
        className="absolute inset-0 bg-negro/75 backdrop-blur-sm"
      />

      {/* Panel lateral en desktop / hoja inferior en móvil */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Resumen de pedido"
        className={cn(
          "absolute bottom-0 right-0 flex max-h-[90svh] w-full flex-col justify-between rounded-t-3xl border border-crema/15 bg-negro p-6 text-crema shadow-2xl transition-transform duration-300 md:top-0 md:max-h-none md:max-w-md md:rounded-l-3xl md:rounded-tr-none md:p-8",
          abierto
            ? "translate-y-0 md:translate-x-0"
            : "translate-y-full md:translate-y-0 md:translate-x-full",
        )}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between border-b border-crema/12 pb-4">
          <div>
            <p className="etiqueta text-cobre">Tu pedido</p>
            <h2 className="font-titulo text-2xl text-crema">
              Resumen Sensorial
            </h2>
          </div>
          <button
            type="button"
            onClick={cerrarCarrito}
            aria-label="Cerrar carrito"
            className="min-h-[44px] rounded-full border border-crema/25 px-4 text-[11px] uppercase tracking-[0.2em] text-crema hover:border-crema"
          >
            Cerrar
          </button>
        </div>

        {/* Lista + formulario */}
        <div className="my-4 flex-1 space-y-6 overflow-y-auto pr-1">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-crema/12 bg-negro/50 p-6 text-center">
              <p className="font-titulo text-lg text-crema">
                Tu pedido está vacío.
              </p>
              <p className="mt-2 text-sm text-crema/70">
                Elige tu presentación o combo en la carta para armar tu mesa.
              </p>
              <div className="mt-5">
                <Pildora href="#carta" onClick={cerrarCarrito}>
                  Ir a la carta
                </Pildora>
              </div>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.clave}
                    className="flex flex-col gap-3 rounded-2xl border border-crema/12 bg-negro/50 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-titulo text-lg text-crema">
                          {item.nombre}
                        </p>
                        <p className="text-xs text-cobre">{item.sabor}</p>
                        <p className="text-xs text-crema/60">{item.detalle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => eliminarItem(item.clave)}
                        aria-label={`Quitar ${item.nombre}`}
                        className="text-xs text-crema/50 underline hover:text-crema"
                      >
                        Quitar
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => actualizarCantidad(item.clave, -1)}
                          aria-label={`Restar ${item.nombre}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-crema/25 text-sm"
                        >
                          −
                        </button>
                        <span className="min-w-[2ch] text-center text-sm font-semibold">
                          {item.cantidad}
                        </span>
                        <button
                          type="button"
                          onClick={() => actualizarCantidad(item.clave, 1)}
                          aria-label={`Sumar ${item.nombre}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-crema/25 text-sm"
                        >
                          +
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-crema">
                        {formatearCop(item.precioUnitarioCop * item.cantidad)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Datos opcionales de entrega */}
              <div className="space-y-3 border-t border-crema/12 pt-4">
                <p className="etiqueta text-cobre">
                  Datos de entrega (opcional)
                </p>

                <label className="block space-y-1">
                  <span className="text-xs text-crema/70">Nombre</span>
                  <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-crema/20 bg-negro/60 px-3.5 py-2.5 text-sm text-crema placeholder:text-crema/35 focus:border-cobre focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs text-crema/70">
                    Dirección o barrio (opcional — Medellín o Área Metropolitana)
                  </span>
                  <input
                    type="text"
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    placeholder="Ej. Laureles, Envigado, Poblado..."
                    className="w-full rounded-xl border border-crema/20 bg-negro/60 px-3.5 py-2.5 text-sm text-crema placeholder:text-crema/35 focus:border-cobre focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs text-crema/70">Notas</span>
                  <textarea
                    rows={2}
                    value={notas}
                    onChange={(e) => setNotas(e.target.value)}
                    placeholder="Horario, dedicatoria o indicaciones"
                    className="w-full rounded-xl border border-crema/20 bg-negro/60 px-3.5 py-2.5 text-sm text-crema placeholder:text-crema/35 focus:border-cobre focus:outline-none"
                  />
                </label>
              </div>
            </>
          )}
        </div>

        {/* Pie del carrito */}
        {items.length > 0 && (
          <div className="space-y-3 border-t border-crema/12 pt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-crema/75">Subtotal</span>
              <span className="font-titulo text-2xl text-crema">
                {formatearCop(subtotalCop)}
              </span>
            </div>
            <p className="text-xs text-crema/60">
              Domicilio: {CONTACTO.costoDomicilio} ({CONTACTO.cobertura})
            </p>

            <Pildora
              href={enlaceWhatsapp}
              externo
              variante="rellena"
              className="w-full"
            >
              Pagar por WhatsApp
            </Pildora>

            <button
              type="button"
              onClick={limpiarCarrito}
              className="w-full py-1 text-center text-xs text-crema/50 underline hover:text-crema"
            >
              Vaciar pedido
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
