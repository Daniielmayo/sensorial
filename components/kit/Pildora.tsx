import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type PildoraProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variante?: "rellena" | "contorno";
  tamano?: "md" | "lg";
  /** Abre en pestaña nueva con las protecciones habituales. */
  externo?: boolean;
  className?: string;
  "aria-label"?: string;
};

/**
 * Botón de borde fino de 1px, misma forma y comportamiento en toda la página.
 * Se renderiza como enlace si recibe `href` y como botón si recibe `onClick`.
 */
export function Pildora({
  children,
  href,
  onClick,
  variante = "contorno",
  tamano = "md",
  externo = false,
  className,
  "aria-label": ariaLabel,
}: PildoraProps) {
  const clases = cn(
    "pildora",
    variante === "rellena" ? "pildora--rellena" : "pildora--contorno",
    tamano === "lg" && "pildora--lg",
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        target={externo ? "_blank" : undefined}
        rel={externo ? "noopener noreferrer" : undefined}
        className={clases}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className={clases}>
      {children}
    </button>
  );
}
