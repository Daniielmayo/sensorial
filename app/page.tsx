import { AnatomiaBotella } from "@/components/AnatomiaBotella";
import { CapituloVino } from "@/components/CapituloVino";
import { CarritoDrawer } from "@/components/CarritoDrawer";
import { Carta } from "@/components/Carta";
import { Cierre } from "@/components/Cierre";
import { Esencia } from "@/components/Esencia";
import { Eventos } from "@/components/Eventos";
import { Hero } from "@/components/Hero";
import { Navegacion } from "@/components/Navegacion";
import { Presentaciones } from "@/components/Presentaciones";
import { RedNeuronal } from "@/components/RedNeuronal";
import { ReveladoGlobal } from "@/components/kit/ReveladoGlobal";
import { Umbral } from "@/components/Umbral";
import { VINOS } from "@/data/sensorial";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="saltar">
        Saltar al contenido
      </a>

      <Umbral />
      <Navegacion />
      <CarritoDrawer />
      <RedNeuronal modo="progreso" />
      <ReveladoGlobal />

      <main id="contenido" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        <AnatomiaBotella />
        <Esencia />
        <CapituloVino
          sectionId="isabella-tinto"
          fondoId="isabella"
          vino={VINOS.isabella}
          wordmark="ISABELLA"
          fondoOrganicoSrc="/flotante-uvas.png"
          ladoDesktop="izquierda"
        />
        <CapituloVino
          sectionId="jengibre-jamaica"
          fondoId="jengibre"
          vino={VINOS.jengibre}
          wordmark="JENGIBRE"
          fondoOrganicoSrc="/flotante-jamaica.png"
          ladoDesktop="derecha"
        />
        <Presentaciones />
        <Carta />
        <Eventos />
      </main>

      <Cierre />
    </>
  );
}
