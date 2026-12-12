"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Logo } from "@/components/Logo";
import { Microtexto } from "@/components/kit/Microtexto";
import { Pildora } from "@/components/kit/Pildora";
import { Rayos } from "@/components/kit/Rayos";
import { WordmarkGigante } from "@/components/kit/WordmarkGigante";
import { PALABRAS } from "@/lib/contenido";
import { FONDOS, gradiente, halo } from "@/lib/estetica";

const CLAVE_EDAD = "sensorial:mayor-de-edad";

type EstadoEdad = "pendiente" | "si" | "no";

/** Lee la respuesta guardada en la sesión actual. */
function leerEdadGuardada(): EstadoEdad {
  try {
    const guardado = sessionStorage.getItem(CLAVE_EDAD);
    if (guardado === "si" || guardado === "no") return guardado;
  } catch {
    // sessionStorage puede no estar disponible.
  }

  return "pendiente";
}

/** Lectura puntual: la respuesta cambia por interacción, no por suscripción. */
const suscribirEdad = () => () => {};

/** Igual que arriba, pero solo para saber si ya estamos en el cliente. */
const suscribirMontaje = () => () => {};

/**
 * Verificación de mayoría de edad.
 *
 * Es la primera impresión de la marca, así que no se comporta como un modal
 * genérico: ocupa la pantalla, usa el degradado vino→negro, la palabra gigante
 * difuminada y las píldoras compartidas.
 *
 * La respuesta se guarda solo en sessionStorage y siempre dentro de try/catch.
 * Se monta únicamente en el cliente: el servidor no puede leer la sesión y
 * renderizarlo con estado viejo provocaba un salto de foco.
 */
export function VerificacionEdad() {
  const montado = useSyncExternalStore(suscribirMontaje, () => true, () => false);
  const guardada = useSyncExternalStore(
    suscribirEdad,
    leerEdadGuardada,
    () => "pendiente" as EstadoEdad,
  );
  const [respuesta, setRespuesta] = useState<EstadoEdad | null>(null);
  const estado = respuesta ?? guardada;
  const cajaRef = useRef<HTMLDivElement>(null);

  // Bloquea el scroll del documento mientras no haya respuesta.
  useEffect(() => {
    if (!montado || estado !== "pendiente") return;

    const overflowPrevio = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = overflowPrevio;
    };
  }, [montado, estado]);

  // Enfoca la primera opción y encierra el foco dentro del diálogo.
  useEffect(() => {
    if (!montado) return;

    const caja = cajaRef.current;
    if (!caja) return;

    const enfocables = caja.querySelectorAll<HTMLElement>(
      'button, a[href], [tabindex]:not([tabindex="-1"])',
    );

    enfocables[0]?.focus();

    const atraparFoco = (evento: KeyboardEvent) => {
      if (evento.key !== "Tab") return;

      const lista = Array.from(
        caja.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (lista.length === 0) return;

      const primero = lista[0];
      const ultimo = lista[lista.length - 1];

      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    };

    document.addEventListener("keydown", atraparFoco);
    return () => document.removeEventListener("keydown", atraparFoco);
  }, [montado, estado]);

  function responder(valor: "si" | "no") {
    try {
      sessionStorage.setItem(CLAVE_EDAD, valor);
    } catch {
      // Si el almacenamiento falla, la respuesta vale solo para esta visita.
    }

    setRespuesta(valor);

    // Al cerrar el diálogo el foco pasa al contenido principal para que el
    // recorrido con teclado siga un orden predecible sin mostrar el enlace de
    // salto a quien entró con el mouse.
    if (valor === "si") {
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>("#contenido")?.focus();
      });
    }
  }

  function corregirRespuesta() {
    try {
      sessionStorage.removeItem(CLAVE_EDAD);
    } catch {
      // Sin almacenamiento disponible no hay nada que limpiar.
    }

    setRespuesta("pendiente");
  }

  if (!montado) return null;
  if (estado === "si") return null;

  const pendiente = estado === "pendiente";

  return (
    <div
      ref={cajaRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edad-titulo"
      aria-describedby="edad-descripcion"
      className="fixed inset-0 z-[100] flex flex-col overflow-hidden"
      style={{
        background: gradiente(FONDOS.gate),
        ["--acento" as string]: FONDOS.gate.acento,
      }}
    >
      {/* Halo cálido y palabra gigante difuminada: fondo editorial. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: halo(FONDOS.gate, "50% 55%") }}
      />
      <WordmarkGigante
        texto={PALABRAS.gate}
        className="left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2"
        tamano="clamp(4rem, 20vw, 15rem)"
        opacidad={0.09}
        desenfoque={13}
        tono="crema"
        parallax={0}
      />
      <Rayos intensidad={0.75} angulo={-24} cantidad={3} color="rgba(189, 97, 42, 0.18)" />

      {/* Grano local: el overlay global queda por debajo de este diálogo. */}
      <div aria-hidden="true" className="grano-local" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
        <Logo tamano={44} className="justify-center" />

        {pendiente ? (
          <>
            <h2
              id="edad-titulo"
              className="titulo mt-10 max-w-[13ch] text-[clamp(2.3rem,9vw,4.2rem)]"
            >
              ¿Eres mayor de edad?
            </h2>
            <p
              id="edad-descripcion"
              className="mt-5 max-w-sm text-[15px] leading-relaxed text-crema/70"
            >
              Para entrar a SENSORIAL necesitamos confirmar que tienes 18 años o
              más.
            </p>

            <div className="mt-10 flex w-full max-w-xs flex-col items-center gap-3">
              <Pildora
                variante="rellena"
                tamano="lg"
                onClick={() => responder("si")}
                className="w-full justify-center"
              >
                Sí, soy mayor de edad
              </Pildora>
              <Pildora
                variante="contorno"
                onClick={() => responder("no")}
                className="w-full justify-center"
              >
                No
              </Pildora>
            </div>
          </>
        ) : (
          <>
            <h2
              id="edad-titulo"
              className="titulo mt-10 max-w-[14ch] text-[clamp(2rem,7vw,3.4rem)]"
            >
              Gracias por tu honestidad.
            </h2>
            <p
              id="edad-descripcion"
              className="mt-5 max-w-sm text-[15px] leading-relaxed text-crema/70"
            >
              Este sitio es solo para mayores de edad. Vuelve cuando cumplas 18.
            </p>
            <Pildora
              variante="contorno"
              onClick={corregirRespuesta}
              className="mt-9"
            >
              Corregir respuesta
            </Pildora>
          </>
        )}
      </div>

      {/* Microtextos de esquina y leyenda legal. */}
      <Microtexto
        tono="tenue"
        decorativo={false}
        className="left-5 top-5 text-left md:left-8 md:top-7"
      >
        Solo para mayores de edad
      </Microtexto>
      <Microtexto
        tono="tenue"
        decorativo={false}
        className="right-5 top-5 text-right md:right-8 md:top-7"
      >
        {/* En móvil se acorta para no chocar con la esquina izquierda. */}
        <span className="md:hidden">Medellín</span>
        <span className="hidden md:inline">Medellín · Colombia</span>
      </Microtexto>
      <Microtexto
        tono="tenue"
        decorativo={false}
        className="bottom-5 left-1/2 w-full max-w-md -translate-x-1/2 px-6 text-center"
      >
        {`El exceso de alcohol es perjudicial para la salud`}
      </Microtexto>
    </div>
  );
}
