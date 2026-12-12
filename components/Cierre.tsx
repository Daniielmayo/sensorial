import { Logo } from "@/components/Logo";
import { CONTACTO, ENLACES_NAVEGACION, LEGAL } from "@/data/sensorial";
import { FONDOS_SECCION } from "@/lib/estetica";
import { AcordeonMovil, type ItemAcordeon } from "./kit/AcordeonMovil";
import { Pildora } from "./kit/Pildora";
import { WordmarkGigante } from "./kit/WordmarkGigante";

const ITEMS_CIERRE_MOVIL: readonly ItemAcordeon[] = [
  {
    id: "cierre-contacto",
    titulo: "Contacto directo",
    contenido: (
      <ul className="space-y-1 text-sm text-crema/85">
        <li>
          <a
            href={CONTACTO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center transition-colors hover:text-cobre"
          >
            WhatsApp: {CONTACTO.telefonoDisplay}
          </a>
        </li>
        <li>
          <a
            href={CONTACTO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center transition-colors hover:text-cobre"
          >
            Instagram: {CONTACTO.instagram}
          </a>
        </li>
        <li>
          <a
            href={`mailto:${CONTACTO.correo}`}
            className="inline-flex min-h-[40px] items-center transition-colors hover:text-cobre"
          >
            Correo: {CONTACTO.correo}
          </a>
        </li>
      </ul>
    ),
  },
  {
    id: "cierre-cobertura",
    titulo: "Cobertura y envíos",
    contenido: (
      <div className="space-y-1.5 text-sm text-crema/80">
        <p>{CONTACTO.cobertura}</p>
        <p className="text-crema/65">Domicilio: {CONTACTO.costoDomicilio}</p>
      </div>
    ),
  },
  {
    id: "cierre-recorrido",
    titulo: "Recorrido",
    contenido: (
      <ul className="space-y-1 text-sm text-crema/85">
        {ENLACES_NAVEGACION.map((enlace) => (
          <li key={enlace.href}>
            <a
              href={enlace.href}
              className="inline-flex min-h-[40px] items-center transition-colors hover:text-cobre"
            >
              {enlace.etiqueta}
            </a>
          </li>
        ))}
      </ul>
    ),
  },
];

/**
 * 10. CIERRE Y LEGALES.
 * - En móvil (< 768px): acordeón compacto animado para Contacto, Cobertura y Recorrido.
 * - En desktop (>= 768px): grilla abierta de 3 columnas.
 */
export function Cierre() {
  return (
    <footer
      id="cierre"
      className="seccion pt-12 pb-24 md:pt-32 md:pb-24"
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

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 md:gap-12 md:px-10">
        {/* Identidad y resumen */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-crema/12 pb-8 md:flex-row md:items-center md:gap-8 md:pb-12">
          <div className="flex items-center gap-4">
            <Logo tamano={44} conTexto={false} className="shrink-0 text-crema" />
            <div>
              <p className="etiqueta text-cobre">
                {CONTACTO.marca} Vino Artesanal Desde {CONTACTO.desde}
              </p>
              <p className="mt-1 font-titulo text-xl text-crema md:text-2xl">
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

        {/* MÓVIL (< 768px): Acordeón compacto (inicia colapsado para acortar el final) */}
        <div className="md:hidden">
          <AcordeonMovil items={ITEMS_CIERRE_MOVIL} inicialAbierto={null} />
        </div>

        {/* DESKTOP (>= 768px): Enlaces rápidos + contacto en 3 columnas */}
        <div className="hidden gap-10 md:grid md:grid-cols-3">
          <div className="space-y-3">
            <p className="etiqueta text-cobre">Recorrido</p>
            <ul className="space-y-2 text-sm text-crema/80">
              {ENLACES_NAVEGACION.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    className="transition-colors hover:text-cobre"
                  >
                    {enlace.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="etiqueta text-cobre">Contacto directo</p>
            <ul className="space-y-2 text-sm text-crema/80">
              <li>
                <a
                  href={CONTACTO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cobre"
                >
                  WhatsApp: {CONTACTO.telefonoDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACTO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cobre"
                >
                  Instagram: {CONTACTO.instagram}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACTO.correo}`}
                  className="transition-colors hover:text-cobre"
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
        <div className="space-y-2 pt-2 text-center text-[10px] uppercase tracking-[0.18em] text-crema/60 md:border-t md:border-crema/12 md:pt-6 md:text-[11px] md:tracking-[0.2em]">
          <p>{LEGAL.excesoAlcohol}</p>
          <p>{LEGAL.menoresEdad}</p>
        </div>
      </div>

      {/* Palabra gigante recortada abajo como sello */}
      <div className="relative mt-6 h-16 overflow-hidden sm:h-24 md:mt-10 md:h-36">
        <WordmarkGigante
          texto={CONTACTO.marca}
          tono="crema"
          opacidad={0.14}
          parallax={0}
          tamano="clamp(4.2rem, 20vw, 18rem)"
          className="left-1/2 top-0 -translate-x-1/2"
        />
      </div>
    </footer>
  );
}
