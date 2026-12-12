import { Logo } from "@/components/Logo";
import { FondoSeccion } from "@/components/kit/FondoSeccion";
import { Microtexto } from "@/components/kit/Microtexto";
import { PALABRAS } from "@/lib/contenido";
import { MARCA, REDES } from "@/lib/contenido";
import { FONDOS } from "@/lib/estetica";
import { WordmarkGigante } from "./kit/WordmarkGigante";

/**
 * Footer: cierre de marca.
 *
 * Mantiene el grano global, un degradado a negro y la palabra SENSORIAL
 * recortada por la mitad como sello final.
 */
export function Footer() {
  return (
    <footer className="relative isolate overflow-clip pb-40 pt-14 md:pb-48 md:pt-16">
      <FondoSeccion fondo={FONDOS.footer} posicionHalo="50% 20%" />

      <Microtexto className="left-5 top-6 md:left-10 md:top-8">
        Vino artesanal
      </Microtexto>
      {/* En móvil la leyenda se acorta para no chocar con el logo. */}
      <Microtexto className="right-5 top-6 text-right md:hidden">
        Desde {MARCA.desde}
      </Microtexto>
      <Microtexto className="hidden md:block md:right-10 md:top-8 md:text-right">
        Desde {MARCA.desde} · {MARCA.ciudad}, {MARCA.pais}
      </Microtexto>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-5 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo tamano={40} />
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-crema/55">
              Vino artesanal hecho en Medellín, Colombia. Desde {MARCA.desde}.
            </p>
          </div>

          <div>
            <p className="etiqueta text-cobre">Síguenos</p>

            {REDES.length > 0 ? (
              <ul className="mt-4 flex flex-col gap-3 md:items-end">
                {REDES.map((red) => (
                  <li key={red.nombre}>
                    <a
                      href={red.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-crema/75 transition-colors duration-300 hover:text-cobre"
                    >
                      {red.nombre}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-[13px] text-crema/45 md:text-right">
                [completar: enlaces a redes sociales]
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-cobre/20 pt-7">
          <p className="text-[11px] uppercase leading-relaxed tracking-[0.22em] text-crema/60">
            {MARCA.legal}
          </p>
          <p className="mt-4 text-[11px] tracking-[0.08em] text-crema/35">
            © {MARCA.nombre}. Todos los derechos reservados.
          </p>
        </div>
      </div>

      {/* Sello final: solo se ve la mitad superior de las letras. */}
      <WordmarkGigante
        texto={PALABRAS.footer}
        className="bottom-0 left-1/2 w-full -translate-x-1/2 translate-y-[46%] text-center"
        tamano="clamp(4.5rem, 24vw, 18rem)"
        opacidad={0.09}
        tono="crema"
        parallax={0}
      />
    </footer>
  );
}
