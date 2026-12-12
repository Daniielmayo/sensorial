"use client";

import { PALABRAS } from "@/lib/contenido";
import { MARCA } from "@/lib/contenido";
import { FONDOS } from "@/lib/estetica";
import { CirculoFlecha } from "./kit/CirculoFlecha";
import { FondoOrganico } from "./kit/FondoOrganico";
import { FondoSeccion } from "./kit/FondoSeccion";
import { Microtexto } from "./kit/Microtexto";
import { Pildora } from "./kit/Pildora";
import { Rayos } from "./kit/Rayos";
import { Script } from "./kit/Script";
import { WordmarkGigante } from "./kit/WordmarkGigante";
import { RedNodos } from "./RedNodos";

/**
 * Dónde conseguirlos: la segunda sección silenciosa.
 *
 * Palabra gigante BRINDA detrás del CTA, una sola píldora grande con círculo de
 * flecha y la cobertura en script. Nada más compite por la atención.
 */
export function Contacto() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="relative isolate overflow-clip py-[18svh] md:py-[22svh]"
      style={{ ["--acento" as string]: FONDOS.contacto.acento }}
    >
      <FondoSeccion fondo={FONDOS.contacto} posicionHalo="50% 55%" />

      <FondoOrganico
        src="/flotante-jamaica.png"
        className="bottom-[-10%] left-[-8%] h-[60%] w-[45%]"
        tono={FONDOS.contacto.arriba}
        opacidad={0.14}
        desenfoque={44}
      />

      <WordmarkGigante
        texto={PALABRAS.contacto}
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        tamano="clamp(4.5rem, 28vw, 20rem)"
        opacidad={0.09}
        tono="crema"
        parallax={1.5}
      />

      <RedNodos
        className="absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_5%,transparent_65%)]"
        tono="cobre"
        opacidad={0.3}
      />

      <Rayos
        intensidad={0.35}
        angulo={-26}
        cantidad={2}
        color="rgba(189, 97, 42, 0.12)"
      />

      <Microtexto className="left-5 top-8 md:left-10 md:top-10">
        Distribución
      </Microtexto>
      <Microtexto className="right-5 top-8 text-right md:right-10 md:top-10">
        Pedidos por WhatsApp
      </Microtexto>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center md:px-10">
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

          <Pildora
            href={MARCA.whatsapp}
            externo
            variante="rellena"
            tamano="lg"
            className="mt-9 w-full max-w-[320px] justify-center gap-4 whitespace-nowrap pr-2 tracking-[0.18em] md:max-w-none md:w-auto md:tracking-[0.26em]"
            aria-label="Escríbenos por WhatsApp"
          >
            Escríbenos por WhatsApp
            <CirculoFlecha direccion="diagonal" tamano={40} />
          </Pildora>

          <Script tono="crema" className="mt-9 max-w-md">
            {MARCA.distribucion}
          </Script>

          <p className="mt-5 text-[13px] leading-relaxed text-crema/45">
            [completar: horarios de atención y puntos de venta]
          </p>
        </div>
      </div>
    </section>
  );
}
