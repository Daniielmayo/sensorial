import { CONTACTO, EVENTOS_DATA } from "@/data/sensorial";
import { FONDOS_SECCION } from "@/lib/estetica";
import { AcordeonMovil } from "./kit/AcordeonMovil";
import { Microtexto } from "./kit/Microtexto";
import { Pildora } from "./kit/Pildora";
import { PuenteSeccion } from "./kit/PuenteSeccion";
import { SliderMovil } from "./kit/SliderMovil";
import { WordmarkGigante } from "./kit/WordmarkGigante";

const CASOS_ACORDEON = EVENTOS_DATA.casos.map((caso) => ({
  id: `evento-${caso.numero}`,
  titulo: caso.titulo,
  contenido: caso.texto,
}));

/**
 * 9. EVENTOS Y CÓMO PEDIR (sección silenciosa).
 * 4 casos de uso sin inventar capacidades ni precios + CTA "Cotiza tu evento"
 * + los 3 pasos de "Cómo hacer tu pedido".
 */
export function Eventos() {
  const whatsappEvento = `${CONTACTO.whatsappUrl}?text=${encodeURIComponent(
    "Hola Sensorial, quiero cotizar un pedido para un evento.",
  )}`;

  return (
    <section
      id="eventos"
      className="seccion flex flex-col justify-between py-14 md:min-h-svh md:py-32"
      style={{ background: FONDOS_SECCION.eventos.background }}
    >
      {/* Resplandor interno oliva tenue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 52% at 45% 50%, rgba(108, 99, 76, 0.14) 0%, rgba(14, 11, 10, 0) 70%)",
        }}
      />

      <WordmarkGigante
        texto={EVENTOS_DATA.wordmark}
        tono="cobre"
        opacidad={0.1}
        parallax={3}
        tamano="clamp(3.6rem, 15vw, 14rem)"
        className="left-1/2 top-[22%] z-[2] -translate-x-1/2"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-8 px-5 md:gap-16 md:px-10">
        {/* Cabecera Eventos */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <h2 className="titulo-seccion text-crema">{EVENTOS_DATA.titulo}</h2>
            <p className="text-base leading-relaxed text-crema/75">
              {EVENTOS_DATA.subtitulo}
            </p>
          </div>

          <Pildora
            href={whatsappEvento}
            externo
            variante="rellena"
            className="w-full sm:w-auto"
          >
            {EVENTOS_DATA.cta}
          </Pildora>
        </div>

        {/* MÓVIL (< 640px): Acordeón animado para los 4 casos de uso */}
        <div className="sm:hidden">
          <AcordeonMovil items={CASOS_ACORDEON} />
        </div>

        {/* TABLET / DESKTOP (>= 640px): 4 casos de uso en grilla abierta */}
        <div className="hidden gap-8 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {EVENTOS_DATA.casos.map((caso) => (
            <article
              key={caso.numero}
              className="space-y-3 border-t border-crema/15 pt-5"
            >
              <span className="etiqueta text-cobre">{caso.numero}</span>
              <h3 className="font-titulo text-xl text-crema">
                {caso.titulo}
              </h3>
              <p className="text-sm leading-relaxed text-crema/75">
                {caso.texto}
              </p>
            </article>
          ))}
        </div>

        {/* Cómo hacer tu pedido: slider en móvil y grilla de 3 columnas en desktop */}
        <div className="space-y-5 border-t border-crema/15 pt-6 md:space-y-6 md:pt-8">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
            <h3 className="font-titulo text-2xl text-crema">
              {EVENTOS_DATA.pasosTitulo}
            </h3>
            <p className="text-xs uppercase tracking-[0.2em] text-cobre">
              {CONTACTO.cobertura}
            </p>
          </div>

          <div className="md:hidden">
            <SliderMovil
              ariaLabel={EVENTOS_DATA.pasosTitulo}
              slideClassName="w-[82vw] max-w-[320px]"
            >
              {EVENTOS_DATA.pasos.map((paso) => (
                <div
                  key={paso.numero}
                  className="h-full space-y-2 rounded-2xl border border-crema/15 bg-negro/45 p-5"
                >
                  <span className="etiqueta text-cobre">{paso.numero}</span>
                  <h4 className="font-titulo text-lg text-crema">
                    {paso.titulo}
                  </h4>
                  <p className="text-sm leading-relaxed text-crema/80">
                    {paso.texto}
                  </p>
                </div>
              ))}
            </SliderMovil>
          </div>

          <div className="hidden gap-8 md:grid md:grid-cols-3">
            {EVENTOS_DATA.pasos.map((paso) => (
              <div key={paso.numero} className="space-y-2 pt-2">
                <span className="etiqueta text-cobre">{paso.numero}</span>
                <h4 className="font-titulo text-lg text-crema">
                  {paso.titulo}
                </h4>
                <p className="text-sm leading-relaxed text-crema/75">
                  {paso.texto}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between border-t border-crema/10 pt-4 text-crema/60">
          <Microtexto className="static whitespace-pre-line text-left">
            {EVENTOS_DATA.microIzquierda}
          </Microtexto>
          <Microtexto className="static whitespace-pre-line text-right">
            {EVENTOS_DATA.microDerecha}
          </Microtexto>
        </div>
      </div>

      <PuenteSeccion color="rgba(106, 16, 47, 0.08)" />
    </section>
  );
}
