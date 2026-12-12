import { CapituloBotella } from "@/components/CapituloBotella";
import { Contacto } from "@/components/Contacto";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Manifiesto } from "@/components/Manifiesto";
import { Maridaje } from "@/components/Maridaje";
import { ReveladoGlobal } from "@/components/kit/ReveladoGlobal";
import { Transicion } from "@/components/Transicion";
import { VerificacionEdad } from "@/components/VerificacionEdad";
import { ISABELLA, JENGIBRE } from "@/lib/contenido";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="saltar">
        Saltar al contenido
      </a>

      <VerificacionEdad />
      <ReveladoGlobal />

      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <Manifiesto />
        <CapituloBotella {...ISABELLA} />
        <Transicion />
        <CapituloBotella {...JENGIBRE} />
        <Maridaje />
        <Contacto />
      </main>

      <Footer />
    </>
  );
}
