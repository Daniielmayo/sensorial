/**
 * Paleta de fondos por sección.
 *
 * La regla de continuidad es estricta: el color `abajo` de una sección es
 * exactamente el `arriba` de la siguiente, así no hay cortes visibles.
 */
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
  hero: {
    arriba: "#0E0B0A",
    abajo: "#150D0C",
    acento: "#BD612A",
    halo: "rgba(106, 16, 47, 0.34)",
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
  transicion: {
    arriba: "#4A0B22",
    abajo: "#3A1410",
    acento: "#BD612A",
    halo: "rgba(242, 107, 91, 0.16)",
  },
  jengibre: {
    arriba: "#3A1410",
    abajo: "#3E1512",
    acento: "#F26B5B",
    halo: "rgba(242, 107, 91, 0.2)",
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

/** Degradado vertical continuo entre secciones. */
export function gradiente(fondo: Fondo) {
  return `linear-gradient(180deg, ${fondo.arriba} 0%, ${fondo.abajo} 100%)`;
}

/** Halo radial que da profundidad sin romper la continuidad del fondo. */
export function halo(fondo: Fondo, posicion = "50% 60%") {
  return `radial-gradient(ellipse at ${posicion}, ${fondo.halo} 0%, rgba(14, 11, 10, 0) 62%)`;
}
