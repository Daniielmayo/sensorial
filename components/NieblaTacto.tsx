"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type NieblaTactoProps = {
  temperatura: string;
};

function suscribirMovimientoReducido(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function leerMovimientoReducido() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Momento estrella de Tacto en Jengibre y Flor de Jamaica:
 * Capa de niebla fría con gotas de condensación que el usuario limpia
 * arrastrando el dedo o el mouse. Incluye botón accesible "Descubrir" y
 * estado directo para prefers-reduced-motion.
 */
export function NieblaTacto({ temperatura }: NieblaTactoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [limpiado, setLimpiado] = useState(false);
  const movimientoReducido = useSyncExternalStore(
    suscribirMovimientoReducido,
    leerMovimientoReducido,
    () => false,
  );
  const descubierto = limpiado || movimientoReducido;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || descubierto) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const esMovil = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, esMovil ? 1.25 : 1.75);

    let ancho = 0;
    let alto = 0;
    let arrastrando = false;
    let trazos = 0;

    function pintarNiebla() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      ancho = Math.max(1, rect.width);
      alto = Math.max(1, rect.height);
      canvas.width = Math.floor(ancho * dpr);
      canvas.height = Math.floor(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Vaho frío sobre el vidrio
      ctx.globalCompositeOperation = "source-over";
      const grad = ctx.createLinearGradient(0, 0, ancho, alto);
      grad.addColorStop(0, "rgba(232, 221, 204, 0.88)");
      grad.addColorStop(0.5, "rgba(214, 203, 192, 0.82)");
      grad.addColorStop(1, "rgba(242, 107, 91, 0.28)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, ancho, alto);

      // Gotas sutiles de condensación
      const gotas = esMovil ? 18 : 34;
      for (let i = 0; i < gotas; i++) {
        const gx = Math.random() * ancho;
        const gy = Math.random() * alto;
        const gr = 1.5 + Math.random() * 3.2;
        ctx.beginPath();
        ctx.arc(gx, gy, gr, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
        ctx.fill();
      }
    }

    pintarNiebla();

    function borrarEn(clientX: number, clientY: number) {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.globalCompositeOperation = "destination-out";
      const radio = esMovil ? 28 : 34;
      const grad = ctx.createRadialGradient(x, y, 2, x, y, radio);
      grad.addColorStop(0, "rgba(0,0,0,1)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radio, 0, Math.PI * 2);
      ctx.fill();

      trazos += 1;
      if (trazos >= 18) {
        setLimpiado(true);
      }
    }

    const alBajar = (e: PointerEvent) => {
      arrastrando = true;
      borrarEn(e.clientX, e.clientY);
    };
    const alMover = (e: PointerEvent) => {
      if (!arrastrando) return;
      borrarEn(e.clientX, e.clientY);
    };
    const alSubir = () => {
      arrastrando = false;
    };

    canvas.addEventListener("pointerdown", alBajar);
    canvas.addEventListener("pointermove", alMover);
    window.addEventListener("pointerup", alSubir);
    window.addEventListener("resize", pintarNiebla);

    return () => {
      canvas.removeEventListener("pointerdown", alBajar);
      canvas.removeEventListener("pointermove", alMover);
      window.removeEventListener("pointerup", alSubir);
      window.removeEventListener("resize", pintarNiebla);
    };
  }, [descubierto]);

  return (
    <div className="mt-5 space-y-4">
      <div className="relative overflow-hidden rounded-2xl border border-coral/35 bg-negro/40 p-5">
        {/* Contenido que se descubre debajo de la niebla */}
        <div className="relative z-0">
          <p className="font-titulo text-2xl text-crema md:text-3xl">
            {temperatura}
          </p>
        </div>

        {/* Canvas de niebla que se limpia al arrastrar */}
        {!descubierto && (
          <canvas
            ref={canvasRef}
            aria-label="Zona empañada: arrastra para limpiar la niebla y descubrir la temperatura"
            className="absolute inset-0 z-10 h-full w-full cursor-grab touch-none active:cursor-grabbing"
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-crema/65">
          {descubierto
            ? "Temperatura descubierta."
            : "Limpia la niebla arrastrando el dedo o el mouse."}
        </p>
        {!descubierto && (
          <button
            type="button"
            onClick={() => setLimpiado(true)}
            className="min-h-[44px] rounded-full border border-coral/55 bg-negro/50 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-crema transition-colors hover:border-coral hover:bg-coral hover:text-negro"
          >
            Descubrir
          </button>
        )}
      </div>
    </div>
  );
}
