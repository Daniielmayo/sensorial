/**
 * Sistema de fondos por sección con uniones imperceptibles.
 *
 * - Cada sección define únicamente su color protagonista (`mid`).
 * - Los bordes `top` y `bottom` se derivan automáticamente de un negro cálido
 *   (#0E0B0A) mezclado ~10% con el color protagonista vecino, y el `bottom` de
 *   la sección N es EXACTAMENTE el `top` de la sección N+1.
 * - La interpolación usa smoothstep para llegar y salir con pendiente cero.
 */

const NEGRO_CALIDO = "#0E0B0A";

export type IdSeccion =
  | "hero"
  | "anatomia"
  | "esencia"
  | "isabella"
  | "jengibre"
  | "presentaciones"
  | "carta"
  | "eventos"
  | "cierre";

type DefinicionSeccion = {
  id: IdSeccion;
  mid: string;
  /** Si true, la unión previa pasa por negro cálido puro (cambio de paleta opuesta). */
  respiroPrevio?: boolean;
};

const SECCIONES_ORDENADAS: readonly DefinicionSeccion[] = [
  { id: "hero", mid: "#1B0B10" },
  { id: "anatomia", mid: "#14100E" },
  { id: "esencia", mid: "#160B0F" },
  { id: "isabella", mid: "#4A0B22" },
  { id: "jengibre", mid: "#3D1712", respiroPrevio: true },
  { id: "presentaciones", mid: "#1A1210" },
  { id: "carta", mid: "#120D0C" },
  { id: "eventos", mid: "#17150F" },
  { id: "cierre", mid: "#2A0B16" },
];

const ease = (t: number) => t * t * (3 - 2 * t);

const half = (a: string, b: string, from: number, to: number, n = 12) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return `color-mix(in oklab, ${b} ${(ease(t) * 100).toFixed(1)}%, ${a}) ${(
      from +
      (to - from) * t
    ).toFixed(1)}%`;
  });

/** Genera un degradado vertical con pendiente cero en los bordes (smoothstep). */
export const sectionBg = (top: string, mid: string, bottom: string) =>
  `linear-gradient(180deg, ${[
    ...half(top, mid, 0, 50),
    ...half(mid, bottom, 50, 100),
  ].join(", ")})`;

/**
 * Arreglo central de uniones: cada unión N une la sección N con la N+1.
 * Se mezcla ~10% del color protagonista vecino sobre negro cálido (#0E0B0A),
 * o negro cálido puro cuando hay cambio de paleta (Isabella -> Jengibre).
 */
const UNIONES: string[] = SECCIONES_ORDENADAS.slice(0, -1).map((actual, i) => {
  const siguiente = SECCIONES_ORDENADAS[i + 1];
  if (siguiente.respiroPrevio) return NEGRO_CALIDO;
  return `color-mix(in oklab, ${siguiente.mid} 10%, ${NEGRO_CALIDO})`;
});

export type FondoSeccionConfig = {
  top: string;
  mid: string;
  bottom: string;
  background: string;
};

export const FONDOS_SECCION: Record<IdSeccion, FondoSeccionConfig> =
  SECCIONES_ORDENADAS.reduce(
    (acc, sec, idx) => {
      const top = idx === 0 ? NEGRO_CALIDO : UNIONES[idx - 1];
      const bottom =
        idx === SECCIONES_ORDENADAS.length - 1 ? NEGRO_CALIDO : UNIONES[idx];

      acc[sec.id] = {
        top,
        mid: sec.mid,
        bottom,
        background: sectionBg(top, sec.mid, bottom),
      };
      return acc;
    },
    {} as Record<IdSeccion, FondoSeccionConfig>,
  );

/* Compatibilidad con componentes legacy que aún importan FONDOS */
export type Fondo = {
  arriba: string;
  abajo: string;
  acento: string;
  halo: string;
};

export const FONDOS = {
  gate: {
    arriba: "#4A0B22",
    abajo: "#150D0C",
    acento: "#BD612A",
    halo: "rgba(106, 16, 47, 0.55)",
  },
  manifiesto: {
    arriba: "#150D0C",
    abajo: "#1D0A11",
    acento: "#BD612A",
    halo: "rgba(106, 16, 47, 0.2)",
  },
  isabella: {
    arriba: "#1D0A11",
    abajo: "#4A0B22",
    acento: "#BD612A",
    halo: "rgba(189, 97, 42, 0.2)",
  },
  jengibre: {
    arriba: "#4A0B22",
    abajo: "#3E1512",
    acento: "#F26B5B",
    halo: "rgba(242, 107, 91, 0.2)",
  },
  transicion: {
    arriba: "#4A0B22",
    abajo: "#3A1410",
    acento: "#BD612A",
    halo: "rgba(242, 107, 91, 0.16)",
  },
  maridaje: {
    arriba: "#3E1512",
    abajo: "#24100E",
    acento: "#BD612A",
    halo: "rgba(189, 97, 42, 0.14)",
  },
  contacto: {
    arriba: "#24100E",
    abajo: "#170F0D",
    acento: "#BD612A",
    halo: "rgba(106, 16, 47, 0.28)",
  },
  footer: {
    arriba: "#170F0D",
    abajo: "#0E0B0A",
    acento: "#BD612A",
    halo: "rgba(106, 16, 47, 0.18)",
  },
} as const satisfies Record<string, Fondo>;

export function gradiente(fondo: Fondo) {
  return `linear-gradient(180deg, ${fondo.arriba} 0%, ${fondo.abajo} 100%)`;
}

export function halo(fondo: Fondo, posicion = "50% 60%") {
  return `radial-gradient(ellipse at ${posicion}, ${fondo.halo} 0%, rgba(14, 11, 10, 0) 62%)`;
}
