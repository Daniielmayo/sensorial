"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const CLAVE_CARRITO = "sensorial:carrito:v1";
const suscribirMontaje = () => () => {};

export type ItemCarrito = {
  clave: string;
  productoId: string;
  nombre: string;
  detalle: string;
  sabor: string;
  precioUnitarioCop: number;
  cantidad: number;
};

type CarritoContextValue = {
  items: ItemCarrito[];
  cantidadTotal: number;
  subtotalCop: number;
  abierto: boolean;
  recienAgregado: string | null;
  abrirCarrito: () => void;
  cerrarCarrito: () => void;
  agregarItem: (item: Omit<ItemCarrito, "clave" | "cantidad">, cantidad?: number) => void;
  actualizarCantidad: (clave: string, delta: number) => void;
  eliminarItem: (clave: string) => void;
  limpiarCarrito: () => void;
};

const CarritoContext = createContext<CarritoContextValue | null>(null);

function leerCarritoGuardado(): ItemCarrito[] {
  try {
    const crudo = localStorage.getItem(CLAVE_CARRITO);
    if (!crudo) return [];
    const parsed = JSON.parse(crudo);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CarritoProvider({ children }: { children: ReactNode }) {
  const hidratado = useSyncExternalStore(
    suscribirMontaje,
    () => true,
    () => false,
  );
  const [itemsInternos, setItems] = useState<ItemCarrito[]>(() =>
    typeof window === "undefined" ? [] : leerCarritoGuardado(),
  );
  const [abierto, setAbierto] = useState(false);
  const [recienAgregado, setRecienAgregado] = useState<string | null>(null);

  const items = useMemo(
    () => (hidratado ? itemsInternos : []),
    [hidratado, itemsInternos],
  );

  useEffect(() => {
    if (!hidratado) return;
    try {
      localStorage.setItem(CLAVE_CARRITO, JSON.stringify(itemsInternos));
    } catch {
      // localStorage puede estar deshabilitado.
    }
  }, [itemsInternos, hidratado]);

  const abrirCarrito = useCallback(() => setAbierto(true), []);
  const cerrarCarrito = useCallback(() => setAbierto(false), []);

  const agregarItem = useCallback(
    (nuevo: Omit<ItemCarrito, "clave" | "cantidad">, cantidad = 1) => {
      const clave = `${nuevo.productoId}::${nuevo.sabor}`;
      setItems((previos) => {
        const existente = previos.find((item) => item.clave === clave);
        if (existente) {
          return previos.map((item) =>
            item.clave === clave
              ? { ...item, cantidad: item.cantidad + cantidad }
              : item,
          );
        }
        return [...previos, { ...nuevo, clave, cantidad }];
      });
      setRecienAgregado(`${nuevo.nombre} (${nuevo.sabor})`);
    },
    [],
  );

  useEffect(() => {
    if (!recienAgregado) return;
    const timer = window.setTimeout(() => setRecienAgregado(null), 2600);
    return () => window.clearTimeout(timer);
  }, [recienAgregado]);

  const actualizarCantidad = useCallback((clave: string, delta: number) => {
    setItems((previos) =>
      previos
        .map((item) =>
          item.clave === clave
            ? { ...item, cantidad: item.cantidad + delta }
            : item,
        )
        .filter((item) => item.cantidad > 0),
    );
  }, []);

  const eliminarItem = useCallback((clave: string) => {
    setItems((previos) => previos.filter((item) => item.clave !== clave));
  }, []);

  const limpiarCarrito = useCallback(() => setItems([]), []);

  const cantidadTotal = useMemo(
    () => items.reduce((acc, item) => acc + item.cantidad, 0),
    [items],
  );

  const subtotalCop = useMemo(
    () => items.reduce((acc, item) => acc + item.precioUnitarioCop * item.cantidad, 0),
    [items],
  );

  const valor = useMemo<CarritoContextValue>(
    () => ({
      items,
      cantidadTotal,
      subtotalCop,
      abierto,
      recienAgregado,
      abrirCarrito,
      cerrarCarrito,
      agregarItem,
      actualizarCantidad,
      eliminarItem,
      limpiarCarrito,
    }),
    [
      items,
      cantidadTotal,
      subtotalCop,
      abierto,
      recienAgregado,
      abrirCarrito,
      cerrarCarrito,
      agregarItem,
      actualizarCantidad,
      eliminarItem,
      limpiarCarrito,
    ],
  );

  return (
    <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
  );
}

export function useCarrito() {
  const ctx = useContext(CarritoContext);
  if (!ctx) {
    throw new Error("useCarrito debe usarse dentro de <CarritoProvider>");
  }
  return ctx;
}
