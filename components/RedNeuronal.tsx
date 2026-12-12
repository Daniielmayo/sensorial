"use client";

import { useRef } from "react";

import { cn } from "@/lib/cn";
import { gsap, useGSAP } from "@/lib/gsap";

type CapituloRed =
  | "apagada"
  | "esencia"
  | "isabella"
  | "jengibre"
  | "carta"
  | "cierre";

type RedNeuronalProps = {
  modo?: "umbral" | "progreso";
  capituloActivo?: CapituloRed;
  className?: string;
};

type NodoRed = {
  id: string;
  x: number;
  y: number;
  grupo: Exclude<CapituloRed, "apagada">;
  radio: number;
};

const NODOS: readonly NodoRed[] = [
  { id: "e1", x: 180, y: 120, grupo: "esencia", radio: 3.5 },
  { id: "e2", x: 340, y: 80, grupo: "esencia", radio: 3.5 },
  { id: "e3", x: 520, y: 140, grupo: "esencia", radio: 3.5 },
  { id: "e4", x: 700, y: 95, grupo: "esencia", radio: 3.5 },
  { id: "i1", x: 240, y: 270, grupo: "isabella", radio: 4 },
  { id: "i2", x: 420, y: 240, grupo: "isabella", radio: 4 },
  { id: "i3", x: 600, y: 290, grupo: "isabella", radio: 4 },
  { id: "i4", x: 780, y: 240, grupo: "isabella", radio: 4 },
  { id: "i5", x: 960, y: 280, grupo: "isabella", radio: 4 },
  { id: "j1", x: 160, y: 460, grupo: "jengibre", radio: 4 },
  { id: "j2", x: 360, y: 420, grupo: "jengibre", radio: 4 },
  { id: "j3", x: 560, y: 470, grupo: "jengibre", radio: 4 },
  { id: "j4", x: 760, y: 430, grupo: "jengibre", radio: 4 },
  { id: "j5", x: 980, y: 460, grupo: "jengibre", radio: 4 },
  { id: "c1", x: 280, y: 630, grupo: "carta", radio: 3.2 },
  { id: "c2", x: 520, y: 610, grupo: "carta", radio: 3.2 },
  { id: "c3", x: 760, y: 640, grupo: "carta", radio: 3.2 },
  { id: "f1", x: 600, y: 730, grupo: "cierre", radio: 4.5 },
];

const ENLACES: ReadonlyArray<[number, number]> = [
  [0, 1], [1, 2], [2, 3],
  [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 7], [3, 8],
  [4, 5], [5, 6], [6, 7], [7, 8],
  [4, 9], [4, 10], [5, 10], [6, 11], [7, 12], [8, 13],
  [9, 10], [10, 11], [11, 12], [12, 13],
  [9, 14], [10, 14], [11, 15], [12, 16], [13, 16],
  [14, 15], [15, 16], [14, 17], [15, 17], [16, 17],
];

const COLOR_GRUPO: Record<Exclude<CapituloRed, "apagada">, string> = {
  esencia: "var(--crema)",
  isabella: "var(--vino)",
  jengibre: "var(--coral)",
  carta: "var(--cobre)",
  cierre: "var(--cobre)",
};

export function RedNeuronal({
  modo = "progreso",
  className,
}: RedNeuronalProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (modo !== "progreso") return;

      const svg = svgRef.current;
      if (!svg) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          normal: "(prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const { reducido } = contexto.conditions as {
            normal: boolean;
            reducido: boolean;
          };

          const enlaces = gsap.utils.toArray<SVGPathElement>(
            "[data-red-enlace]",
            svg,
          );
          const nodos = gsap.utils.toArray<SVGCircleElement>(
            "[data-red-nodo]",
            svg,
          );

          if (reducido) {
            gsap.set(enlaces, { strokeDashoffset: 0, opacity: 0.25 });
            gsap.set(nodos, { opacity: 0.7, scale: 1 });
            return;
          }

          gsap.set(enlaces, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0.14 });
          gsap.set(nodos, {
            opacity: 0.12,
            scale: 0.75,
            transformOrigin: "center",
            transformBox: "fill-box",
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.8,
            },
          });

          tl.to(
            enlaces,
            {
              strokeDashoffset: 0,
              opacity: 0.38,
              stagger: 0.03,
              ease: "none",
            },
            0,
          ).to(
            nodos,
            {
              opacity: 0.9,
              scale: 1.15,
              stagger: 0.05,
              ease: "none",
            },
            0.05,
          );
        },
      );

      return () => mm.revert();
    },
    { scope: svgRef, dependencies: [modo] },
  );

  const esUmbral = modo === "umbral";

  return (
    <svg
      ref={svgRef}
      data-red-neuronal={modo}
      viewBox="0 0 1160 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "pointer-events-none select-none",
        esUmbral
          ? "absolute inset-0 h-full w-full opacity-20"
          : "fixed inset-0 z-[1] h-full w-full opacity-55",
        className,
      )}
    >
      <g fill="none" strokeWidth="1" strokeLinecap="round">
        {ENLACES.map(([desde, hasta], idx) => {
          const a = NODOS[desde];
          const b = NODOS[hasta];
          const color = COLOR_GRUPO[b.grupo];

          return (
            <path
              key={`red-enlace-${idx}`}
              data-red-enlace
              d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
              pathLength={1}
              stroke={esUmbral ? "var(--crema)" : color}
              opacity={esUmbral ? 0.18 : 0.14}
            />
          );
        })}
      </g>

      <g>
        {NODOS.map((nodo) => (
          <circle
            key={nodo.id}
            data-red-nodo
            data-grupo={nodo.grupo}
            cx={nodo.x}
            cy={nodo.y}
            r={nodo.radio}
            fill={esUmbral ? "var(--crema)" : COLOR_GRUPO[nodo.grupo]}
            opacity={esUmbral ? 0.22 : 0.12}
          />
        ))}
      </g>
    </svg>
  );
}
