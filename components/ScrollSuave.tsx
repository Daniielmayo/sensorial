"use client";

import { useRendimiento } from "@/hooks/useRendimiento";
import { useScrollSuave } from "@/hooks/useScrollSuave";

/** Inicializa el scroll suave global y el muestreo de rendimiento. */
export function ScrollSuave() {
  useScrollSuave();
  useRendimiento();
  return null;
}
