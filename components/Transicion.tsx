"use client";

import Image from "next/image";
import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Transición entre capítulos: el fondo pasa de vino a negro cálido y
 * a un coral oscuro con capas de opacidad, mientras la botella I sale arriba.
 */
export function Transicion() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const seccion = ref.current;
      if (!seccion) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          // Al menos una condición debe cumplirse para que GSAP ejecute el
          // callback; por eso se declaran las dos variantes de movimiento.
          normal: "(prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const condiciones = contexto.conditions as {
            normal: boolean;
            reducido: boolean;
          };

          const capaNegra =
            seccion.querySelector<HTMLElement>("[data-capa-negra]");
          const capaCoral =
            seccion.querySelector<HTMLElement>("[data-capa-coral]");
          const botella = seccion.querySelector<HTMLElement>(
            "[data-botella-transicion]",
          );
          const sombra = seccion.querySelector<HTMLElement>(
            "[data-sombra-transicion]",
          );
          const texto = seccion.querySelector<HTMLElement>(
            "[data-transicion-texto]",
          );

          if (!capaNegra || !capaCoral || !botella || !sombra || !texto) {
            return;
          }

          if (condiciones.reducido) {
            gsap.set(capaCoral, { opacity: 0.45 });
            gsap.set(texto, { opacity: 1, y: 0 });
            return;
          }

          const linea = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: seccion,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });

          // El tramo final deja respirar la pantalla coral con el texto antes
          // de que el sticky suelte la sección.
          linea
            .to(capaNegra, { opacity: 1, duration: 0.26 }, 0)
            .to(capaCoral, { opacity: 1, duration: 0.26 }, 0.34)
            .fromTo(
              texto,
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.14 },
              0.5,
            )
            .fromTo(
              botella,
              { yPercent: 0, rotation: 0, opacity: 1 },
              {
                yPercent: -118,
                rotation: 7,
                opacity: 0,
                duration: 0.44,
                ease: "power1.in",
              },
              0.18,
            )
            .to(sombra, { opacity: 0, scaleX: 0.55, duration: 0.3 }, 0.3);
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    // `overflow-clip` recorta sin crear un contenedor de scroll: así el hijo
    // `sticky` sigue funcionando (con `overflow-hidden` se rompe).
    <section
      ref={ref}
      id="transicion"
      aria-label="Transición entre capítulos"
      className="relative h-[170svh] overflow-clip bg-[#32081a] motion-reduce:h-auto"
    >
      <div
        data-capa-negra
        aria-hidden="true"
        className="absolute inset-0 bg-negro opacity-0"
      />
      <div
        data-capa-coral
        aria-hidden="true"
        className="absolute inset-0 bg-[#3f1712] opacity-0"
      />

      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden motion-reduce:static motion-reduce:h-[100svh]">
        <div data-botella-transicion className="relative">
          <Image
            src="/botella-isabella.webp"
            alt="Botella de Isabella Tinto de SENSORIAL saliendo de escena"
            width={800}
            height={2000}
            loading="lazy"
            sizes="(max-width: 767px) 40vw, 260px"
            className="h-[62svh] w-auto object-contain md:h-[68svh]"
          />
        </div>
        <div
          data-sombra-transicion
          aria-hidden="true"
          className="absolute bottom-[16svh] left-1/2 h-4 w-[30vw] -translate-x-1/2 rounded-[50%] bg-black/70 blur-xl"
        />

        <div
          data-transicion-texto
          className="absolute bottom-[10svh] left-1/2 w-full max-w-md -translate-x-1/2 px-6 text-center"
        >
          <p className="etiqueta text-coral">El viaje continúa</p>
          <p className="titulo mt-3 text-[clamp(1.9rem,5vw,3.2rem)]">
            Dos vinos. Un mismo viaje.
          </p>
        </div>
      </div>
    </section>
  );
}
