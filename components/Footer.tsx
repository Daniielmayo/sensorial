import { Logo } from "@/components/Logo";
import { MARCA, REDES } from "@/lib/contenido";

/** Footer con marca, redes pendientes y la leyenda legal obligatoria. */
export function Footer() {
  return (
    <footer className="relative border-t border-cobre/20 bg-negro px-5 py-14 md:px-10 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo tamano={40} />
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-crema/55">
              Vino artesanal hecho en Medellín, Colombia. Desde 2020.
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
    </footer>
  );
}
