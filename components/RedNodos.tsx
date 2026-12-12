import { cn } from "@/lib/cn";

type RedNodosProps = {
  className?: string;
  tono?: "crema" | "cobre";
  opacidad?: number;
};

/** Puntos del motivo gráfico: una red de nodos conectados. */
const PUNTOS: Array<[number, number]> = [
  [80, 120],
  [220, 60],
  [360, 140],
  [520, 80],
  [680, 150],
  [840, 90],
  [1000, 160],
  [1140, 110],
  [140, 300],
  [300, 260],
  [460, 320],
  [620, 270],
  [780, 340],
  [940, 280],
  [1100, 330],
  [60, 500],
  [220, 470],
  [400, 520],
  [560, 460],
  [720, 540],
  [880, 480],
  [1040, 540],
  [1160, 470],
  [180, 680],
  [360, 640],
  [540, 700],
  [700, 650],
  [860, 710],
  [1020, 660],
  [1140, 700],
];

/** Conexiones entre los puntos de la red. */
const ENLACES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
  [0, 8], [1, 9], [2, 9], [2, 10], [3, 10], [4, 11], [4, 12],
  [5, 12], [5, 13], [6, 13], [6, 14], [7, 14],
  [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14],
  [8, 15], [8, 16], [9, 16], [10, 16], [10, 17], [11, 17],
  [11, 18], [12, 18], [12, 19], [13, 19], [14, 20], [14, 21],
  [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22],
  [15, 23], [16, 23], [16, 24], [17, 24], [17, 25], [18, 25],
  [18, 26], [19, 26], [19, 27], [20, 27], [20, 28], [21, 28], [21, 29],
  [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29],
];

/**
 * Red de nodos en SVG. Se reutiliza como motivo de marca en el hero,
 * los capítulos y la sección de contacto.
 */
export function RedNodos({
  className,
  tono = "crema",
  opacidad = 0.5,
}: RedNodosProps) {
  const color = tono === "cobre" ? "var(--cobre)" : "var(--crema)";

  return (
    <svg
      data-red-nodos
      viewBox="0 0 1200 800"
      className={cn("pointer-events-none", className)}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity={opacidad}
      >
        {ENLACES.map(([desde, hasta], indice) => {
          const a = PUNTOS[desde];
          const b = PUNTOS[hasta];

          return (
            <path
              key={`enlace-${indice}`}
              d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`}
              pathLength={1}
            />
          );
        })}
      </g>
      <g fill={color}>
        {PUNTOS.map(([x, y], indice) => (
          <circle
            key={`nodo-${indice}`}
            data-nodo
            cx={x}
            cy={y}
            r={indice % 5 === 0 ? 3.4 : 2.2}
            opacity={indice % 5 === 0 ? 0.9 : 0.55}
          />
        ))}
      </g>
    </svg>
  );
}
