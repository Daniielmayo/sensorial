/**
 * Capa de datos tipada de SENSORIAL (Sección 6 y 7 del Prompt Maestro v2).
 *
 * Única fuente de verdad para vinos, presentaciones, carta, contacto, legal
 * y textos de navegación/hero/umbral. Los campos pendientes con el cliente
 * están marcados explícitamente con [completar] o [verificar].
 */

export type IdVino = "isabella" | "jengibre";
export type IdPresentacion = "grande" | "piba";
export type CategoriaCarta = "Individuales" | "Combos" | "Cajas Eventos";
export type FiltroCarta = "Toda la carta" | CategoriaCarta;
export type OpcionMezcla =
  | "Mitad y mitad"
  | "Solo Isabella Tinto"
  | "Solo Jengibre y Flor de Jamaica"
  | "Distribución personalizada";

export type VinoData = {
  id: IdVino;
  numeral: string;
  nombre: string;
  estilo: string;
  lema: string;
  perfil: readonly string[];
  temperatura: string;
  maridaje: readonly string[];
  gradoAlcoholico: string;
  imagen: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  paleta: "vino" | "coral";
};

export type PresentacionData = {
  id: IdPresentacion;
  nombre: string;
  volumenMl: number;
  precioCop: number;
  copas: string;
  descripcion: string;
};

export type ProductoCarta = {
  id: string;
  nombre: string;
  detalle: string;
  categoria: CategoriaCarta;
  precioCop: number;
  precioIndividualEquivalenteCop: number;
  ahorroCop: number;
  esCajaPersonalizable?: boolean;
  unidadesCaja?: number;
  mezclasDisponibles?: readonly OpcionMezcla[];
};

export const VINOS: Record<IdVino, VinoData> = {
  isabella: {
    id: "isabella",
    numeral: "01",
    nombre: "Isabella Tinto",
    estilo: "Tinto Clásico",
    lema: "Clásico, frutal y envolvente",
    perfil: [
      "Uva Isabella fresca",
      "Frutos rojos maduros",
      "Final cálido",
    ],
    temperatura: "14 °C – 16 °C (o a tu gusto)",
    maridaje: [
      "Carnes a la plancha o asadas",
      "Pastas boloñesa o napolitana",
      "Tablas de quesos semicurados",
      "Empanadas y chorizos artesanales",
      "Chocolate oscuro",
    ],
    gradoAlcoholico: "[completar]",
    imagen: {
      src: "/bottle/bottle-isabella.webp",
      alt: "Botella de vino artesanal Isabella Tinto de SENSORIAL",
      width: 584,
      height: 2203,
    },
    paleta: "vino",
  },
  jengibre: {
    id: "jengibre",
    numeral: "02",
    nombre: "Jengibre y Flor de Jamaica",
    estilo: "Botánico Especiado",
    lema: "Innovador, fresco y vibrante",
    perfil: [
      "Flor de Jamaica",
      "Jengibre fresco",
      "Destello especiado",
    ],
    temperatura: "8 °C – 10 °C (o bien frío con hielo)",
    maridaje: [
      "Comida asiática o agridulce",
      "Pollo al horno o a la plancha",
      "Ensaladas frescas con frutas",
      "Quesos suaves o queso crema",
      "Ceviches y picadas ligeras",
    ],
    gradoAlcoholico: "[completar]",
    imagen: {
      src: "/bottle/bottle-jamaica.webp",
      alt: "Botella de vino artesanal Jengibre y Flor de Jamaica de SENSORIAL",
      width: 584,
      height: 2203,
    },
    paleta: "coral",
  },
};

export const PRESENTACIONES: Record<IdPresentacion, PresentacionData> = {
  grande: {
    id: "grande",
    nombre: "Botella Grande",
    volumenMl: 750,
    precioCop: 40000,
    copas: "5 a 6 copas aprox.",
    descripcion: "Formato clásico para compartir",
  },
  piba: {
    id: "piba",
    nombre: "Piba Personal",
    volumenMl: 180,
    precioCop: 15000,
    copas: "1 copa generosa",
    descripcion: "Formato práctico y personal",
  },
};

const PRECIO_GRANDE = PRESENTACIONES.grande.precioCop;
const PRECIO_PIBA = PRESENTACIONES.piba.precioCop;

function crearProductoCarta(
  base: Omit<ProductoCarta, "ahorroCop">,
): ProductoCarta {
  return {
    ...base,
    ahorroCop: Math.max(0, base.precioIndividualEquivalenteCop - base.precioCop),
  };
}

export const MEZCLAS_CAJA: readonly OpcionMezcla[] = [
  "Mitad y mitad",
  "Solo Isabella Tinto",
  "Solo Jengibre y Flor de Jamaica",
  "Distribución personalizada",
];

export const FILTROS_CARTA: readonly FiltroCarta[] = [
  "Toda la carta",
  "Individuales",
  "Combos",
  "Cajas Eventos",
];

export const CARTA: readonly ProductoCarta[] = [
  crearProductoCarta({
    id: "individual-grande",
    nombre: "Botella Grande",
    detalle: "1 × 750 ml",
    categoria: "Individuales",
    precioCop: 40000,
    precioIndividualEquivalenteCop: PRECIO_GRANDE,
  }),
  crearProductoCarta({
    id: "individual-piba",
    nombre: "Piba Personal",
    detalle: "1 × 180 ml",
    categoria: "Individuales",
    precioCop: 15000,
    precioIndividualEquivalenteCop: PRECIO_PIBA,
  }),
  crearProductoCarta({
    id: "combo-doble-grande",
    nombre: "Doble Grande",
    detalle: "2 × 750 ml",
    categoria: "Combos",
    precioCop: 70000,
    precioIndividualEquivalenteCop: PRECIO_GRANDE * 2,
  }),
  crearProductoCarta({
    id: "combo-duo-sensorial",
    nombre: "Dúo Sensorial",
    detalle: "1 × 750 ml + 1 × 180 ml",
    categoria: "Combos",
    precioCop: 50000,
    precioIndividualEquivalenteCop: PRECIO_GRANDE + PRECIO_PIBA,
  }),
  crearProductoCarta({
    id: "combo-doble-piba",
    nombre: "Doble Piba",
    detalle: "2 × 180 ml",
    categoria: "Combos",
    precioCop: 25000,
    precioIndividualEquivalenteCop: PRECIO_PIBA * 2,
  }),
  crearProductoCarta({
    id: "caja-x12-grandes",
    nombre: "Caja ×12 Grandes",
    detalle: "12 × 750 ml personalizable",
    categoria: "Cajas Eventos",
    precioCop: 400000,
    precioIndividualEquivalenteCop: PRECIO_GRANDE * 12,
    esCajaPersonalizable: true,
    unidadesCaja: 12,
    mezclasDisponibles: MEZCLAS_CAJA,
  }),
  crearProductoCarta({
    id: "caja-x24-pibas",
    nombre: "Caja ×24 Pibas",
    detalle: "24 × 180 ml personalizable",
    categoria: "Cajas Eventos",
    precioCop: 270000,
    precioIndividualEquivalenteCop: PRECIO_PIBA * 24,
    esCajaPersonalizable: true,
    unidadesCaja: 24,
    mezclasDisponibles: MEZCLAS_CAJA,
  }),
];

export const TIP_SENSORIAL = "[completar con el cliente]";

export const CONTACTO = {
  marca: "SENSORIAL",
  ciudad: "Medellín",
  pais: "Colombia",
  desde: "2020",
  telefonoDisplay: "+57 310 225 2283",
  whatsappUrl: "https://wa.me/573102252283",
  instagram: "@sensorialvinoartesanal",
  instagramUrl: "https://instagram.com/sensorialvinoartesanal",
  correo: "pedidos@sensorialvino.co",
  cobertura: "Medellín, Antioquia y Área Metropolitana",
  costoDomicilio: "A confirmar por WhatsApp",
} as const;

export const LEGAL = {
  excesoAlcohol: "EL EXCESO DE ALCOHOL ES PERJUDICIAL PARA LA SALUD.",
  menoresEdad: "Prohíbese el expendio de bebidas embriagantes a menores de edad.",
} as const;

export type EnlaceNavegacion = {
  etiqueta: string;
  href: string;
};

export const ENLACES_NAVEGACION: readonly EnlaceNavegacion[] = [
  { etiqueta: "Esencia", href: "#esencia" },
  { etiqueta: "Isabella Tinto", href: "#isabella-tinto" },
  { etiqueta: "Jengibre & Jamaica", href: "#jengibre-jamaica" },
  { etiqueta: "Carta", href: "#carta" },
  { etiqueta: "Eventos", href: "#eventos" },
];

export const UMBRAL_DATA = {
  etiqueta: "SENSORIAL Medellín 2020",
  frase: "Cierra los ojos un momento.",
  pregunta: "Este viaje es solo para mayores de 18 años.",
  si: "Sí soy mayor",
  no: "No",
  abrir: "Abrir los sentidos",
  rechazo:
    "Gracias por visitarnos. Cuando cumplas la mayoría de edad, aquí te espera una copa.",
} as const;

export const HERO_DATA = {
  wordmark: "SENSORIAL",
  titulo: "Un viaje hacia tus sentidos en cada copa.",
  esquinaSupIzq: "SENSORIAL\nMedellín 2020",
  esquinaSupDer: "Vino artesanal\nColombia",
  esquinaInfIzq: "Hecho a mano\nAntioquia",
  esquinaInfDer: "Desde 2020\n+57 310 225 2283",
} as const;

export type PuntoAnatomia = {
  id: string;
  titulo: string;
  texto: string;
  top: string;
  left: string;
};

export const ANATOMIA_DATA = {
  eyebrow: "Anatomía de la botella",
  wordmark: "HECHO A MANO",
  titulo: "Cada detalle cuenta una historia.",
  subtitulo: "Toca o pasa por los puntos de la botella para descubrirlo.",
  microIzquierda: "Sellado artesanal\nLote cuidado",
  microDerecha: "Medellín 2020\nColombia",
  puntos: [
    {
      id: "sellado",
      titulo: "Sellado artesanal",
      texto:
        "Calidad sin atajos. Cuidado desde la fruta fresca hasta el sellado.",
      top: "14%",
      left: "52%",
    },
    {
      id: "cerebro",
      titulo: "Cerebro + Botella",
      texto:
        "Los sentidos en la mente. Aromas y sabores que despiertan emociones y recuerdos.",
      top: "52%",
      left: "47%",
    },
    {
      id: "medellin",
      titulo: "Medellín 2020",
      texto:
        "Pensado para todas las mesas de Colombia.",
      top: "78%",
      left: "53%",
    },
  ] satisfies readonly PuntoAnatomia[],
} as const;

export type PilarEsencia = {
  numero: string;
  titulo: string;
  texto: string;
};

export const ESENCIA_DATA = {
  eyebrow: "La Esencia",
  wordmark: "SENTIR",
  frase: "Todos nuestros sentidos convergen en la mente.",
  microIzquierda: "Cuatro pilares\nUna sola idea",
  microDerecha: "Red encendida\n01 — 04",
  pilares: [
    {
      numero: "01",
      titulo: "Calidad sin atajos",
      texto: "Cuidado en cada proceso de producción.",
    },
    {
      numero: "02",
      titulo: "Autenticidad e innovación",
      texto: "Vinos que cuentan historias.",
    },
    {
      numero: "03",
      titulo: "Pasión por el detalle",
      texto: "Vivimos cada parte del proceso.",
    },
    {
      numero: "04",
      titulo: "Compromiso contigo",
      texto: "Cada botella refleja lo que somos.",
    },
  ] satisfies readonly PilarEsencia[],
} as const;

export const PRESENTACIONES_DATA = {
  eyebrow: "Presentaciones",
  wordmark: "TU MEDIDA",
  titulo: "Dos tamaños, el mismo cuidado.",
  subtitulo:
    "Elige entre compartir la mesa completa o abrir una copa personal sin esperar ocasión.",
  cta: "Ver carta",
  microIzquierda: "750 ml · 180 ml\nEscala real",
  microDerecha: "Para compartir\nO para ti",
} as const;

export const EVENTOS_DATA = {
  eyebrow: "Eventos y pedidos",
  wordmark: "ENCUENTROS",
  titulo: "Lleva Sensorial a tus momentos.",
  subtitulo:
    "Desde una reunión íntima hasta regalos de marca, preparamos cada pedido con el mismo detalle.",
  cta: "Cotiza tu evento",
  casos: [
    {
      numero: "01",
      titulo: "Celebraciones memorables",
      texto: "Bodas, cumpleaños y cenas donde una buena copa abre la conversación.",
    },
    {
      numero: "02",
      titulo: "Recordatorios originales",
      texto: "Pibas personales pensadas para que tus invitados se lleven un detalle real.",
    },
    {
      numero: "03",
      titulo: "Regalos corporativos",
      texto: "Cajas curadas para agradecer a equipos, aliados y clientes.",
    },
    {
      numero: "04",
      titulo: "Gastronomía y aliados",
      texto: "Restaurantes, cafés y espacios que buscan vino artesanal colombiano en su carta.",
    },
  ],
  pasosTitulo: "Cómo hacer tu pedido",
  pasos: [
    {
      numero: "01",
      titulo: "Elige tu presentación",
      texto: "Botella Grande de 750 ml, Piba Personal de 180 ml, combos o cajas para eventos.",
    },
    {
      numero: "02",
      titulo: "Define tus sabores",
      texto: "Isabella Tinto, Jengibre y Flor de Jamaica o una mezcla a tu medida.",
    },
    {
      numero: "03",
      titulo: "Recibe en tu mesa",
      texto: "Entregas en Medellín, Antioquia y Área Metropolitana.",
    },
  ],
  microIzquierda: "Medellín, Antioquia\nÁrea Metropolitana",
  microDerecha: "Atención directa\nPor WhatsApp",
} as const;

export function construirMensajeWhatsapp(params: {
  items: ReadonlyArray<{
    cantidad: number;
    nombre: string;
    sabor: string;
    precioUnitarioCop: number;
  }>;
  subtotalCop: number;
  nombre?: string;
  direccion?: string;
  notas?: string;
}): string {
  const lineas: string[] = ["Hola Sensorial, quiero hacer un pedido:"];

  for (const item of params.items) {
    const totalLinea = formatearCop(item.precioUnitarioCop * item.cantidad);
    lineas.push(
      `• ${item.cantidad} × ${item.nombre} (${item.sabor}) — ${totalLinea}`,
    );
  }

  lineas.push(`Subtotal: ${formatearCop(params.subtotalCop)}`);
  if (params.nombre?.trim()) {
    lineas.push(`Nombre: ${params.nombre.trim()}`);
  }
  if (params.direccion?.trim()) {
    lineas.push(`Barrio/dirección: ${params.direccion.trim()}`);
  }
  if (params.notas?.trim()) {
    lineas.push(`Notas: ${params.notas.trim()}`);
  }
  lineas.push("Envío: a confirmar.");

  return `${CONTACTO.whatsappUrl}?text=${encodeURIComponent(lineas.join("\n"))}`;
}

export function formatearCop(valor: number): string {
  return `$${valor.toLocaleString("es-CO")} COP`;
}
