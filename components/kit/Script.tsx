import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type ScriptProps = {
  children: ReactNode;
  tono?: "crema" | "cobre" | "coral";
  className?: string;
};

const TONOS = {
  crema: "text-crema/80",
  cobre: "text-cobre",
  coral: "text-coral",
} as const;

/** Acento en cursiva. Máximo uno por sección. */
export function Script({ children, tono = "cobre", className }: ScriptProps) {
  return (
    <p className={cn("script", TONOS[tono], className)}>
      {children}
    </p>
  );
}
