"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Logo } from "@/components/Logo";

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
 * La respuesta se guarda solo en sessionStorage y siempre dentro de try/catch.
 * El modal se monta únicamente en el cliente: el servidor no puede leer la
 * sesión y renderizarlo con estado viejo provocaba un salto de foco.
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

  // Enfoca la primera opción y encierra el foco dentro del modal.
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

    // Al cerrar el modal el foco vuelve al inicio del documento para que el
    // recorrido con teclado siga un orden predecible.
    if (valor === "si") {
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(".saltar")?.focus();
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

  return (
    <div
      ref={cajaRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edad-titulo"
      aria-describedby="edad-descripcion"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-negro px-6"
    >
      <div className="w-full max-w-sm text-center">
        <Logo tamano={46} className="justify-center" />
        <div className="mx-auto mt-9 h-px w-12 bg-cobre/70" aria-hidden="true" />

        {estado === "no" ? (
          <>
            <h2
              id="edad-titulo"
              className="titulo mt-8 text-[clamp(2rem,7vw,2.8rem)]"
            >
              Gracias por tu honestidad.
            </h2>
            <p
              id="edad-descripcion"
              className="mt-5 text-[15px] leading-relaxed text-crema/75"
            >
              Este sitio es solo para mayores de edad. Vuelve cuando cumplas
              18.
            </p>
            <button
              type="button"
              onClick={corregirRespuesta}
              className="mt-9 inline-flex min-h-12 items-center justify-center border border-cobre/60 px-7 text-[11px] uppercase tracking-[0.28em] text-crema transition-colors duration-300 hover:border-cobre hover:text-cobre"
            >
              Corregir respuesta
            </button>
          </>
        ) : (
          <>
            <h2
              id="edad-titulo"
              className="titulo mt-8 text-[clamp(2.2rem,8vw,3.1rem)]"
            >
              ¿Eres mayor de edad?
            </h2>
            <p
              id="edad-descripcion"
              className="mt-5 text-[15px] leading-relaxed text-crema/75"
            >
              Para entrar a SENSORIAL necesitamos confirmar que tienes 18 años o
              más.
            </p>

            <div className="mt-9 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => responder("si")}
                className="btn-primario w-full"
              >
                Sí, soy mayor de edad
              </button>
              <button
                type="button"
                onClick={() => responder("no")}
                className="inline-flex min-h-12 w-full items-center justify-center border border-cobre/45 px-7 text-[11px] uppercase tracking-[0.28em] text-crema/85 transition-colors duration-300 hover:border-cobre hover:text-cobre"
              >
                No
              </button>
            </div>
          </>
        )}
      </div>

      <p className="absolute bottom-6 left-1/2 w-full max-w-md -translate-x-1/2 px-6 text-center text-[9px] uppercase tracking-[0.24em] text-crema/40">
        El exceso de alcohol es perjudicial para la salud
      </p>
    </div>
  );
}
