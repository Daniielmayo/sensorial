"use client";

import { useScrollSuave } from "@/hooks/useScrollSuave";

/** Inicializa el scroll suave global. No renderiza nada. */
export function ScrollSuave() {
  useScrollSuave();
  return null;
}
