"use client";

import { useReveladoGlobal } from "@/hooks/useAnimaciones";

/** Activa el revelado compartido de todos los `[data-revelar]`. */
export function ReveladoGlobal() {
  useReveladoGlobal();
  return null;
}
