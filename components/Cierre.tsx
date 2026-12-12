import { Logo } from "@/components/Logo";
import { CONTACTO, ENLACES_NAVEGACION, LEGAL } from "@/data/sensorial";
import { FONDOS_SECCION } from "@/lib/estetica";
import { Pildora } from "./kit/Pildora";
import { WordmarkGigante } from "./kit/WordmarkGigante";

/**
 * 10. CIERRE Y LEGALES.
 * Red completada + logo cerebro-botella, resumen SENSORIAL · Vino Artesanal ·
 * Desde 2020, enlaces rápidos, contacto, aviso legal obligatorio en Colombia
 * y palabra gigante "SENSORIAL" recortada abajo como sello.
 */
export function Cierre() {
  return (
    <footer
      id="cierre"
      className="seccion pt-20 pb-28 md:pt-32 md:pb-24"
      style={{ background: FONDOS_SECCION.cierre.background }}
    >
      {/* Resplandor interno cobre subiendo desde el borde inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 48% at 50% 96%, rgba(189, 97, 42, 0.24) 0%, rgba(14, 11, 10, 0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 md:px-10">
        {/* Identidad y resumen */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-crema/12 pb-12 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <Logo tamano={48} conTexto={false} className="text-crema" />
            <div>
              <p className="etiqueta text-cobre">
                {CONTACTO.marca} Vino Artesanal Desde {CONTACTO.desde}
              </p>
              <p className="mt-1 font-titulo text-2xl text-crema">
                Todos los sentidos se unen en el cerebro.
              </p>
            </div>
          </div>

          <Pildora
            href={CONTACTO.whatsappUrl}
            externo
            variante="rellena"
            className="w-full sm:w-auto"
          >
            Escribir por WhatsApp
          </Pildora>
        </div>

        {/* Enlaces rápidos + contacto */}
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          <div className="space-y-3">
            <p className="etiqueta text-cobre">Recorrido</p>
            <ul className="space-y-1 text-sm text-crema/80 md:space-y-2">
              {ENLACES_NAVEGACION.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    className="inline-flex min-h-[40px] items-center transition-colors hover:text-cobre md:min-h-0"
                  >
                    {enlace.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="etiqueta text-cobre">Contacto directo</p>
            <ul className="space-y-1 text-sm text-crema/80 md:space-y-2">
              <li>
                <a
                  href={CONTACTO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center transition-colors hover:text-cobre md:min-h-0"
                >
                  WhatsApp: {CONTACTO.telefonoDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACTO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center transition-colors hover:text-cobre md:min-h-0"
                >
                  Instagram: {CONTACTO.instagram}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACTO.correo}`}
                  className="inline-flex min-h-[40px] items-center transition-colors hover:text-cobre md:min-h-0"
                >
                  Correo: {CONTACTO.correo}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="etiqueta text-cobre">Cobertura y envíos</p>
            <p className="text-sm text-crema/80">{CONTACTO.cobertura}</p>
            <p className="text-sm text-crema/65">
              Domicilio: {CONTACTO.costoDomicilio}
            </p>
          </div>
        </div>

        {/* Legales obligatorios */}
        <div className="space-y-2 border-t border-crema/12 pt-6 text-center text-[11px] uppercase tracking-[0.2em] text-crema/60">
          <p>{LEGAL.excesoAlcohol}</p>
          <p>{LEGAL.menoresEdad}</p>
        </div>
      </div>

      {/* Palabra gigante recortada abajo como sello */}
      <div className="relative mt-10 h-20 overflow-hidden sm:h-28 md:h-36">
        <WordmarkGigante
          texto={CONTACTO.marca}
          tono="crema"
          opacidad={0.14}
          parallax={0}
          tamano="clamp(4.8rem, 20vw, 18rem)"
          className="left-1/2 top-0 -translate-x-1/2"
        />
      </div>
    </footer>
  );
}
