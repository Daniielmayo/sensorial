import { cn } from "@/lib/cn";

type DestelloProps = {
  tamano?: number;
  className?: string;
  tono?: string;
};

/** Estrella de luz con pulso suave sobre el vidrio o un punto clave. */
export function Destello({
  tamano = 22,
  className,
  tono = "var(--crema)",
}: DestelloProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("destello pointer-events-none absolute", className)}
      style={{ width: tamano, height: tamano }}
    >
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none">
        <path
          d="M12 0.6c.5 5.6 2.8 8.4 10.4 9.4-7.6 1-9.9 3.8-10.4 9.4-.5-5.6-2.8-8.4-10.4-9.4C9.2 9 11.5 6.2 12 .6Z"
          fill={tono}
        />
        <circle cx="12" cy="10" r="1.1" fill="rgba(14,11,10,0.55)" />
      </svg>
    </span>
  );
}
