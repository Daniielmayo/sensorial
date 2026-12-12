"use client";

import { useRevelarAlScroll } from "@/hooks/useAnimaciones";
import { MARCA } from "@/lib/contenido";
import { RedNodos } from "./RedNodos";

/** CTA de WhatsApp y cobertura de distribución. */
export function Contacto() {
  const ref = useRevelarAlScroll<HTMLElement>();

  return (
    <section
      ref={ref}
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="relative overflow-hidden bg-negro py-[16svh] md:py-[20svh]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, rgba(106,16,47,0.3) 0%, rgba(14,11,10,0) 62%)",
        }}
      />
      <RedNodos
        className="absolute inset-0 h-full w-full opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_5%,transparent_65%)]"
        tono="cobre"
        opacidad={0.3}
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center md:px-10">
        <div data-revelar className="flex flex-col items-center">
          <span className="etiqueta text-cobre">Dónde conseguirlos</span>

          <h2
            id="contacto-titulo"
            className="titulo mt-6 text-[clamp(2.4rem,7vw,4.8rem)]"
          >
            ¿Dónde conseguirlos?
          </h2>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-crema/70 md:text-base">
            Escríbenos y te contamos cómo llevar una botella a tu mesa.
          </p>

          <a
            href={MARCA.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primario mt-9"
            aria-label="Escríbenos por WhatsApp"
          >
            <IconoWhatsApp />
            Escríbenos por WhatsApp
          </a>

          <p className="mt-8 max-w-md text-[15px] leading-relaxed text-crema/85">
            {MARCA.distribucion}
          </p>

          <p className="mt-4 text-[13px] leading-relaxed text-crema/45">
            [completar: horarios de atención y puntos de venta]
          </p>
        </div>
      </div>
    </section>
  );
}

function IconoWhatsApp() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 3.4a8.6 8.6 0 0 0-7.4 12.9L3.4 20.6l4.4-1.1A8.6 8.6 0 1 0 12 3.4Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M8.9 8.1c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .6.5l.7 1.5c.1.2.1.4 0 .6l-.4.5c-.2.2-.3.4-.1.7.4.7 1 1.3 1.7 1.7.3.2.5.2.7-.1l.5-.6c.2-.2.4-.3.7-.2l1.5.7c.4.2.5.3.5.5 0 .3-.2 1.3-.8 1.8-.6.5-1.4.8-2.2.7-1.4-.1-3-1-4.2-2.2-1.2-1.2-2.1-2.8-2.2-4.2-.1-.8.3-1.6.8-2.2.3-.3.5-.4.7-.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
