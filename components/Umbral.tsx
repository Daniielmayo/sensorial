"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Pildora } from "@/components/kit/Pildora";
import { Logo } from "@/components/Logo";
import { RedNeuronal } from "@/components/RedNeuronal";
import { UMBRAL_DATA } from "@/data/sensorial";

const CLAVE_EDAD = "sensorial:mayor-de-edad";

type EstadoEdad = "pendiente" | "si" | "no";

function leerEdadGuardada(): EstadoEdad {
  try {
    const guardado = sessionStorage.getItem(CLAVE_EDAD);
    if (guardado === "si" || guardado === "no") return guardado;
  } catch {
    // sessionStorage puede no estar disponible.
  }
  return "pendiente";
}

const suscribirVacio = () => () => {};

export function Umbral() {
  const montado = useSyncExternalStore(
    suscribirVacio,
    () => true,
    () => false,
  );
  const guardada = useSyncExternalStore(
    suscribirVacio,
    leerEdadGuardada,
    () => "pendiente" as EstadoEdad,
  );

  const [estado, setEstado] = useState<EstadoEdad | null>(null);
  const [confirmadoMayor, setConfirmadoMayor] = useState(false);
  const cajaRef = useRef<HTMLDivElement>(null);

  const estadoActual = estado ?? guardada;

  useEffect(() => {
    if (!montado || estadoActual === "si") return;

    const overflowPrevio = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = overflowPrevio;
    };
  }, [montado, estadoActual]);

  useEffect(() => {
    if (!montado || estadoActual === "si") return;
    const caja = cajaRef.current;
    if (!caja) return;

    const primerFoco = caja.querySelector<HTMLElement>(
      'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    primerFoco?.focus();
  }, [montado, estadoActual, confirmadoMayor]);

  if (!montado || estadoActual === "si") return null;

  function elegirNo() {
    try {
      sessionStorage.setItem(CLAVE_EDAD, "no");
    } catch {
      // Ignorar si sessionStorage no está disponible.
    }
    setConfirmadoMayor(false);
    setEstado("no");
  }

  function entrarExperiencia() {
    try {
      sessionStorage.setItem(CLAVE_EDAD, "si");
    } catch {
      // Ignorar si sessionStorage no está disponible.
    }
    setEstado("si");

    const contenido = document.getElementById("contenido");
    contenido?.focus({ preventScroll: true });
  }

  return (
    <div
      ref={cajaRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="umbral-titulo"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-negro px-6 text-center text-crema"
    >
      <RedNeuronal modo="umbral" />

      <div className="relative z-10 flex max-w-md flex-col items-center gap-6">
        <Logo tamano={44} conTexto={false} className="text-crema" />

        <h2
          id="umbral-titulo"
          className="font-titulo text-3xl leading-tight text-crema sm:text-4xl"
        >
          {UMBRAL_DATA.frase}
        </h2>

        {estadoActual === "no" ? (
          <p className="max-w-sm text-sm leading-relaxed text-crema/75">
            {UMBRAL_DATA.rechazo}
          </p>
        ) : (
          <>
            <p className="text-sm text-crema/70">{UMBRAL_DATA.pregunta}</p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Pildora
                variante={confirmadoMayor ? "rellena" : "contorno"}
                onClick={() => setConfirmadoMayor(true)}
                aria-label={UMBRAL_DATA.si}
              >
                {UMBRAL_DATA.si}
              </Pildora>
              <Pildora
                variante="contorno"
                onClick={elegirNo}
                aria-label={UMBRAL_DATA.no}
              >
                {UMBRAL_DATA.no}
              </Pildora>
            </div>

            {confirmadoMayor && (
              <div className="pt-2">
                <Pildora
                  variante="rellena"
                  tamano="lg"
                  onClick={entrarExperiencia}
                >
                  {UMBRAL_DATA.abrir}
                </Pildora>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
