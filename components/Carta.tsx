"use client";

import { useState } from "react";

import {
  CARTA,
  FILTROS_CARTA,
  LEGAL,
  MEZCLAS_CAJA,
  TIP_SENSORIAL,
  VINOS,
  formatearCop,
  type FiltroCarta,
  type ProductoCarta,
} from "@/data/sensorial";
import { useCarrito } from "@/lib/carrito";
import { cn } from "@/lib/cn";
import { FONDOS_SECCION } from "@/lib/estetica";
import { Microtexto } from "./kit/Microtexto";
import { Pildora } from "./kit/Pildora";
import { PuenteSeccion } from "./kit/PuenteSeccion";
import { Rayos } from "./kit/Rayos";
import { WordmarkGigante } from "./kit/WordmarkGigante";

const SABORES_INDIVIDUAL = [
  VINOS.isabella.nombre,
  VINOS.jengibre.nombre,
] as const;

function TarjetaCarta({ producto }: { producto: ProductoCarta }) {
  const { agregarItem, abrirCarrito } = useCarrito();

  const opcionesSabor = producto.esCajaPersonalizable
    ? MEZCLAS_CAJA
    : producto.categoria === "Combos"
      ? MEZCLAS_CAJA
      : SABORES_INDIVIDUAL;

  const [sabor, setSabor] = useState<string>(opcionesSabor[0]);
  const [cantidad, setCantidad] = useState<number>(1);
  const totalCaja = producto.unidadesCaja ?? 12;
  const [isabellaCaja, setIsabellaCaja] = useState<number>(
    Math.floor(totalCaja / 2),
  );

  const jengibreCaja = totalCaja - isabellaCaja;
  const subtotal = producto.precioCop * cantidad;

  function agregar() {
    const saborFinal =
      producto.esCajaPersonalizable && sabor === "Distribución personalizada"
        ? `${isabellaCaja} Isabella Tinto + ${jengibreCaja} Jengibre y Flor de Jamaica`
        : sabor;

    agregarItem(
      {
        productoId: producto.id,
        nombre: producto.nombre,
        detalle: producto.detalle,
        sabor: saborFinal,
        precioUnitarioCop: producto.precioCop,
      },
      cantidad,
    );
    abrirCarrito();
  }

  return (
    <article className="flex flex-col justify-between gap-5 rounded-3xl border border-crema/15 bg-negro/60 p-5 backdrop-blur-md transition-colors hover:border-cobre/55 sm:p-6">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-titulo text-2xl text-crema">
              {producto.nombre}
            </h3>
            <p className="text-xs uppercase tracking-[0.18em] text-crema/60">
              {producto.detalle}
            </p>
          </div>

          {producto.ahorroCop > 0 && (
            <span className="shrink-0 rounded-full border border-cobre/50 bg-vino/55 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-crema">
              Ahorras {formatearCop(producto.ahorroCop)}
            </span>
          )}
        </div>

        <p className="font-titulo text-2xl text-crema">
          {formatearCop(producto.precioCop)}
        </p>

        {/* Selector de sabor / mezcla */}
        <div className="space-y-2 pt-1">
          <p className="text-[11px] uppercase tracking-[0.2em] text-crema/65">
            {producto.esCajaPersonalizable ? "Mezcla" : "Sabor"}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {opcionesSabor.map((opcion) => {
              const activa = opcion === sabor;
              return (
                <button
                  key={opcion}
                  type="button"
                  onClick={() => setSabor(opcion)}
                  aria-pressed={activa}
                  className={cn(
                    "min-h-[44px] rounded-full border px-3.5 py-2 text-xs transition-colors",
                    activa
                      ? "border-cobre bg-crema text-negro font-semibold"
                      : "border-crema/20 bg-negro/35 text-crema/75 hover:border-crema/45",
                  )}
                >
                  {opcion}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selector de distribución exacta cuando eligen Distribución personalizada */}
        {producto.esCajaPersonalizable &&
          sabor === "Distribución personalizada" && (
            <div className="space-y-3 rounded-xl border border-cobre/35 bg-negro/35 p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2 text-crema/90">
                <span>Isabella: {isabellaCaja}</span>
                <span>Jengibre: {jengibreCaja}</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsabellaCaja((v) => Math.max(0, v - 1))}
                  aria-label="Menos botellas de Isabella Tinto"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-crema/25 text-sm text-crema"
                >
                  −
                </button>
                <input
                  type="range"
                  min={0}
                  max={totalCaja}
                  value={isabellaCaja}
                  onChange={(e) => setIsabellaCaja(Number(e.target.value))}
                  aria-label={`Cantidad de Isabella Tinto en ${producto.nombre}`}
                  className="h-8 w-full cursor-pointer accent-cobre"
                />
                <button
                  type="button"
                  onClick={() =>
                    setIsabellaCaja((v) => Math.min(totalCaja, v + 1))
                  }
                  aria-label="Más botellas de Isabella Tinto"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-crema/25 text-sm text-crema"
                >
                  +
                </button>
              </div>
            </div>
          )}

        {/* Tip Sensorial en cajas personalizables */}
        {producto.esCajaPersonalizable && (
          <p className="rounded-xl border border-crema/12 bg-negro/45 px-3.5 py-2.5 text-xs text-crema/70">
            <span className="font-semibold text-cobre">Tip Sensorial: </span>
            {TIP_SENSORIAL}
          </p>
        )}
      </div>

      {/* Cantidad + subtotal + CTA */}
      <div className="space-y-4 border-t border-crema/10 pt-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCantidad((c) => Math.max(1, c - 1))}
              aria-label={`Disminuir cantidad de ${producto.nombre}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-crema/25 text-base text-crema transition-colors hover:border-crema"
            >
              −
            </button>
            <span className="min-w-[2ch] text-center text-sm font-semibold text-crema">
              {cantidad}
            </span>
            <button
              type="button"
              onClick={() => setCantidad((c) => c + 1)}
              aria-label={`Aumentar cantidad de ${producto.nombre}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-crema/25 text-base text-crema transition-colors hover:border-crema"
            >
              +
            </button>
          </div>

          <p className="text-sm text-crema/80">
            Subtotal:{" "}
            <span className="font-semibold text-crema">
              {formatearCop(subtotal)}
            </span>
          </p>
        </div>

        <Pildora variante="rellena" onClick={agregar} className="w-full">
          Agregar al pedido
        </Pildora>
      </div>
    </article>
  );
}

/**
 * 7. CARTA DE PRECIOS, COMBOS Y CAJAS (sección media).
 * Filtros: Toda la carta · Individuales · Combos · Cajas Eventos.
 */
export function Carta() {
  const [filtro, setFiltro] = useState<FiltroCarta>("Toda la carta");

  const productosFiltrados =
    filtro === "Toda la carta"
      ? CARTA
      : CARTA.filter((item) => item.categoria === filtro);

  return (
    <section
      id="carta"
      className="seccion flex min-h-svh flex-col justify-between py-20 md:py-32"
      style={{ background: FONDOS_SECCION.carta.background }}
    >
      {/* Scrim local oscuro detrás de las tarjetas para contraste AA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 70% at 50% 52%, rgba(14, 11, 10, 0.55) 0%, rgba(14, 11, 10, 0) 75%)",
        }}
      />

      <Rayos
        intensidad={0.65}
        angulo={-20}
        cantidad={3}
        color="rgba(232, 221, 204, 0.08)"
      />

      <WordmarkGigante
        texto="CARTA"
        tono="crema"
        opacidad={0.14}
        parallax={4}
        tamano="clamp(4.5rem, 20vw, 18rem)"
        className="left-1/2 top-[22%] z-[2] -translate-x-1/2"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-10 px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="titulo-seccion text-crema">
              Elige cómo destapar tu mesa.
            </h2>
          </div>

          {/* Filtros con scroll horizontal táctil en móvil */}
          <div
            role="tablist"
            aria-label="Filtrar carta"
            className="sin-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
          >
            {FILTROS_CARTA.map((item) => {
              const activo = item === filtro;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={activo}
                  onClick={() => setFiltro(item)}
                  className={cn(
                    "min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors",
                    activo
                      ? "border-cobre bg-crema text-negro font-bold"
                      : "border-crema/20 bg-negro/40 text-crema/80 hover:border-crema/50",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid de productos */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {productosFiltrados.map((producto) => (
            <TarjetaCarta key={producto.id} producto={producto} />
          ))}
        </div>

        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-crema/55">
            {LEGAL.excesoAlcohol}
          </p>

          <div className="flex items-end justify-between border-t border-crema/10 pt-4 text-crema/60">
            <Microtexto className="static whitespace-pre-line text-left">
              {"Precios en COP\nAhorro calculado"}
            </Microtexto>
            <Microtexto className="static whitespace-pre-line text-right">
              {"Pedido directo\nPor WhatsApp"}
            </Microtexto>
          </div>
        </div>
      </div>

      <PuenteSeccion color="rgba(108, 99, 76, 0.08)" />
    </section>
  );
}
