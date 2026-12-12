"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cn";

type SliderMovilProps = {
  children: ReactNode;
  ariaLabel: string;
  /** Índice controlado opcional (por ejemplo, para sincronizar con pines de botella). */
  indiceActivo?: number;
  onCambiarIndice?: (indice: number) => void;
  /** Etiquetas opcionales para mostrar píldoras arriba del slider. */
  etiquetas?: readonly string[];
  acento?: "cobre" | "coral";
  /** Ancho de cada slide en móvil (ej. "w-[85vw] max-w-[340px]" o "w-full"). */
  slideClassName?: string;
  className?: string;
};

/**
 * Carrusel táctil con scroll-snap, seguimiento de slide activo, barras de progreso
 * animadas y sincronización bidireccional opcional con controles externos.
 */
export function SliderMovil({
  children,
  ariaLabel,
  indiceActivo,
  onCambiarIndice,
  etiquetas,
  acento = "cobre",
  slideClassName = "w-[84vw] max-w-[340px]",
  className,
}: SliderMovilProps) {
  const pistaRef = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const total = slides.length;

  const [interno, setInterno] = useState(0);
  const internoRef = useRef(0);
  const actual =
    indiceActivo !== undefined
      ? Math.min(Math.max(0, indiceActivo), Math.max(0, total - 1))
      : Math.min(interno, Math.max(0, total - 1));

  const irASlide = useCallback(
    (indice: number, suave = true) => {
      const pista = pistaRef.current;
      if (!pista) return;
      const nodo = pista.children[indice] as HTMLElement | undefined;
      if (!nodo) return;

      const reducido = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const destino =
        nodo.offsetLeft - (pista.clientWidth - nodo.clientWidth) / 2;

      pista.scrollTo({
        left: Math.max(0, destino),
        behavior: suave && !reducido ? "smooth" : "auto",
      });

      internoRef.current = indice;
      setInterno(indice);
      onCambiarIndice?.(indice);
    },
    [onCambiarIndice],
  );

  // Si cambia indiceActivo desde afuera (ej. toque en pin de botella), desplaza el slider
  const ultimoExternoRef = useRef<number | undefined>(indiceActivo);
  useEffect(() => {
    if (indiceActivo === undefined) return;
    if (ultimoExternoRef.current === indiceActivo) return;
    ultimoExternoRef.current = indiceActivo;
    irASlide(indiceActivo, true);
  }, [indiceActivo, irASlide]);

  // Detecta el slide más cercano al centro durante el swipe táctil
  useEffect(() => {
    const pista = pistaRef.current;
    if (!pista || total <= 1) return;

    let raf = 0;
    const alScrollear = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(() => {
        const centroPista = pista.scrollLeft + pista.clientWidth / 2;
        let mejorIndice = 0;
        let menorDistancia = Number.POSITIVE_INFINITY;

        Array.from(pista.children).forEach((hijo, idx) => {
          const el = hijo as HTMLElement;
          const centroHijo = el.offsetLeft + el.clientWidth / 2;
          const dist = Math.abs(centroPista - centroHijo);
          if (dist < menorDistancia) {
            menorDistancia = dist;
            mejorIndice = idx;
          }
        });

        ultimoExternoRef.current = mejorIndice;
        if (internoRef.current !== mejorIndice) {
          internoRef.current = mejorIndice;
          setInterno(mejorIndice);
          onCambiarIndice?.(mejorIndice);
        }
      });
    };

    pista.addEventListener("scroll", alScrollear, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      pista.removeEventListener("scroll", alScrollear);
    };
  }, [total, onCambiarIndice]);

  if (total === 0) return null;

  const colorBarraActiva = acento === "coral" ? "bg-coral" : "bg-cobre";
  const colorTabActiva =
    acento === "coral"
      ? "border-coral bg-coral text-negro font-semibold"
      : "border-cobre bg-crema text-negro font-semibold";

  return (
    <div className={cn("space-y-4", className)}>
      {/* Pestañas táctiles opcionales */}
      {etiquetas && etiquetas.length > 1 && (
        <div
          role="tablist"
          aria-label={ariaLabel}
          className="sin-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1"
        >
          {etiquetas.map((etiqueta, idx) => {
            const activa = idx === actual;
            return (
              <button
                key={etiqueta}
                type="button"
                role="tab"
                aria-selected={activa}
                onClick={() => irASlide(idx)}
                className={cn(
                  "min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-all duration-300",
                  activa
                    ? colorTabActiva
                    : "border-crema/20 bg-negro/35 text-crema/75",
                )}
              >
                {etiqueta}
              </button>
            );
          })}
        </div>
      )}

      {/* Pista deslizable con snap */}
      <div
        ref={pistaRef}
        role="region"
        aria-roledescription="carrusel"
        aria-label={ariaLabel}
        className="sin-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-1"
      >
        {slides.map((slide, idx) => {
          const activo = idx === actual;
          return (
            <div
              key={idx}
              className={cn(
                "shrink-0 snap-center transition-[transform,opacity] duration-300 ease-out",
                slideClassName,
                activo ? "scale-100 opacity-100" : "scale-[0.97] opacity-65",
              )}
            >
              {slide}
            </div>
          );
        })}
      </div>

      {/* Indicadores animados de progreso + contador */}
      {total > 1 && (
        <div className="flex items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => {
              const activo = idx === actual;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => irASlide(idx)}
                  aria-label={`Ir al elemento ${idx + 1} de ${total}`}
                  className="flex h-6 items-center py-2"
                >
                  <span
                    className={cn(
                      "block h-1 rounded-full transition-all duration-300",
                      activo
                        ? cn("w-7", colorBarraActiva)
                        : "w-2 bg-crema/25",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <span className="text-[11px] tracking-[0.2em] text-crema/55">
            {actual + 1} / {total}
          </span>
        </div>
      )}
    </div>
  );
}
