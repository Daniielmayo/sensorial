"use client";

import { useEffect, useRef } from "react";

type ParticulasAromaProps = {
  paleta: "vino" | "coral";
  activo: boolean;
};

type Particula = {
  x: number;
  y: number;
  radio: number;
  vx: number;
  vy: number;
  alfa: number;
};

export function ParticulasAroma({ paleta, activo }: ParticulasAromaProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !activo) return;

    const reducido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducido) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const esMovil = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, esMovil ? 1.25 : 1.75);
    const cantidad = esMovil ? 14 : 26;

    let ancho = 0;
    let alto = 0;
    let visible = true;
    let rafId = 0;

    function ajustarTamano() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      ancho = Math.max(1, rect.width);
      alto = Math.max(1, rect.height);
      canvas.width = Math.floor(ancho * dpr);
      canvas.height = Math.floor(alto * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    ajustarTamano();

    const particulas: Particula[] = Array.from({ length: cantidad }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      radio: 2 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -0.25 - Math.random() * 0.45,
      alfa: 0.14 + Math.random() * 0.28,
    }));

    const colorBase =
      paleta === "coral" ? "242, 107, 91" : "189, 97, 42";

    const observador = new IntersectionObserver(
      ([entrada]) => {
        visible = entrada?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observador.observe(canvas);

    window.addEventListener("resize", ajustarTamano);

    function dibujar() {
      if (!ctx) return;
      if (visible) {
        ctx.clearRect(0, 0, ancho, alto);
        for (const p of particulas) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -12) {
            p.y = alto + 12;
            p.x = Math.random() * ancho;
          }
          if (p.x < -12) p.x = ancho + 12;
          if (p.x > ancho + 12) p.x = -12;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${colorBase}, ${p.alfa})`;
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(dibujar);
    }

    rafId = window.requestAnimationFrame(dibujar);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", ajustarTamano);
      observador.disconnect();
    };
  }, [paleta, activo]);

  if (!activo) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4] h-full w-full"
    />
  );
}
