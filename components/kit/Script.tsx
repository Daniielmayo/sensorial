import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type ScriptProps = {
  children: ReactNode;
  tono?: "crema" | "cobre" | "coral";
  className?: string;
};

const TONOS = {
  crema: "text-crema/85",
  cobre: "text-cobre",
  coral: "text-coral",
} as const;

/**
 * Acento en cursiva (Pinyon Script). Máximo uno por sección.
 * PENDIENTE DE APROBACIÓN DEL CLIENTE: elemento nuevo fuera del manual de marca.
 */
export function Script({ children, tono = "cobre", className }: ScriptProps) {
  return (
    <p
      data-pendiente-aprobacion="script-cursiva"
      className={cn("script", TONOS[tono], className)}
    >
      {children}
    </p>
  );
}
