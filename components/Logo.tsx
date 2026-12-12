import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  tamano?: number;
  conTexto?: boolean;
};

/**
 * Marca SENSORIAL: cerebro con una botella dentro.
 * El trazo es crema y la botella cobre; ambos heredan el contexto de color.
 */
export function Logo({ className, tamano = 38, conTexto = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        width={tamano}
        height={tamano}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden={conTexto ? true : undefined}
        role={conTexto ? undefined : "img"}
        focusable="false"
      >
        {!conTexto && <title>SENSORIAL</title>}
        <path
          d="M24 5.5c-4.2 0-7.4 1.7-9.3 4.6-3.6-.6-6.5 1.2-7.2 4.3-2.7 1.4-3.8 4.2-2.8 7-2 2.3-1.7 5.5.6 7.4-.4 3.2 1.9 5.8 5.1 6.1 1.4 2.5 4.2 3.6 6.9 2.5 1.5 1.9 4 2.8 6.7 2.8s5.2-.9 6.7-2.8c2.7 1.1 5.5 0 6.9-2.5 3.2-.3 5.5-2.9 5.1-6.1 2.3-1.9 2.6-5.1.6-7.4 1-2.8-.1-5.6-2.8-7-.7-3.1-3.6-4.9-7.2-4.3-1.9-2.9-5.1-4.6-9.3-4.6Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M24 10.5v27M18.2 13.6c-2.2.7-3 2.6-1.9 4.4-2.5 1.4-2.4 4.2-.2 5.6-1.6 2-.9 4.6 1.5 5.6M29.8 13.6c2.2.7 3 2.6 1.9 4.4 2.5 1.4 2.4 4.2.2 5.6 1.6 2 .9 4.6-1.5 5.6"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M22.4 18.8h3.2v3.4l1.3 1.9v9.3h-5.8V24l1.3-1.9v-3.3Z"
          fill="var(--cobre)"
        />
        <path
          d="M23.3 9.8h1.4v2.9h-1.4z"
          fill="var(--cobre)"
          opacity="0.7"
        />
      </svg>
      {conTexto && (
        <span className="font-titulo text-[0.95rem] uppercase leading-none tracking-[0.3em] text-crema">
          SENSORIAL
        </span>
      )}
    </span>
  );
}
