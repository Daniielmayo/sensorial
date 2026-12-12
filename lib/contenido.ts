/**
 * Contenido centralizado de la landing.
 *
 * Los textos marcados con [completar] son datos que debe entregar el cliente.
 * No se inventan notas de cata, grados alcohólicos, precios ni premios.
 */

export type TarjetaSentido = {
  titulo: string;
  texto: string;
};

export type Flotante = {
  src: string;
  alt: string;
  /** Clases de posición y tamaño para la capa decorativa de desktop. */
  clase: string;
};

export type CapituloBotellaData = {
  id: string;
  eyebrow: string;
  numeral: string;
  titulo: string;
  subtitulo: string;
  imagen: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  paleta: "vino" | "coral";
  /** 1 = rota de +18° a -18°; -1 = rota de -18° a +18°. */
  sentidoRotacion: 1 | -1;
  ladoDesktop: "izquierda" | "derecha";
  tarjetas: TarjetaSentido[];
  flotantes: Flotante[];
};

export const MARCA = {
  nombre: "SENSORIAL",
  ciudad: "Medellín",
  pais: "Colombia",
  desde: "2020",
  distribucion:
    "Distribuimos en Medellín, Antioquia y su área metropolitana.",
  legal: "EL EXCESO DE ALCOHOL ES PERJUDICIAL PARA LA SALUD",
  /**
   * [completar] Reemplazar por el enlace real de WhatsApp,
   * por ejemplo: https://wa.me/573001234567
   */
  whatsapp: "https://wa.me/",
};

export const MANIFIESTO =
  "Hacemos vino artesanal con calidad, autenticidad, pasión y compromiso, para que cada momento con tu gente sea único.";

export const ISABELLA: CapituloBotellaData = {
  id: "isabella-tinto",
  eyebrow: "Capítulo I · Vino tinto",
  numeral: "01",
  titulo: "Isabella Tinto",
  subtitulo:
    "El capítulo que abre el viaje: un tinto para volver a lo esencial y compartir sin prisa.",
  imagen: {
    src: "/botella-isabella.webp",
    alt: "Botella de Isabella Tinto de SENSORIAL con su etiqueta crema y la red de nodos grabada",
    width: 800,
    height: 2000,
  },
  paleta: "vino",
  sentidoRotacion: -1,
  ladoDesktop: "izquierda",
  tarjetas: [
    {
      titulo: "Vista",
      texto: "[completar: color, limpieza y cuerpo que se observan en la copa]",
    },
    {
      titulo: "Aroma",
      texto: "[completar: aromas principales que se perciben en nariz]",
    },
    {
      titulo: "Sabor",
      texto: "[completar: notas de sabor, textura y final en boca]",
    },
    {
      titulo: "Maridaje",
      texto: "[completar: alimentos o preparaciones recomendadas]",
    },
  ],
  flotantes: [
    {
      src: "/flotante-uvas.png",
      alt: "Racimo de uvas decorativo",
      clase: "left-[2%] top-[8%] w-24 opacity-30 blur-[2px] lg:w-32",
    },
    {
      src: "/flotante-uvas.png",
      alt: "Racimo de uvas decorativo",
      clase: "right-[4%] bottom-[16%] w-16 opacity-20 blur-[3px] lg:w-20",
    },
  ],
};

export const JENGIBRE: CapituloBotellaData = {
  id: "jengibre-flor-de-jamaica",
  eyebrow: "Capítulo II · Jengibre y flor de jamaica",
  numeral: "02",
  titulo: "Jengibre Flor de Jamaica",
  subtitulo:
    "Un giro inesperado: jengibre y flor de jamaica en una misma copa.",
  imagen: {
    src: "/botella-jengibre.webp",
    alt: "Botella de Jengibre Flor de Jamaica de SENSORIAL con etiqueta crema y flor de jamaica coral",
    width: 800,
    height: 2000,
  },
  paleta: "coral",
  sentidoRotacion: 1,
  ladoDesktop: "derecha",
  tarjetas: [
    {
      titulo: "Vista",
      texto: "[completar: color, limpieza y cuerpo que se observan en la copa]",
    },
    {
      titulo: "Aroma",
      texto: "[completar: aromas principales que se perciben en nariz]",
    },
    {
      titulo: "Sabor",
      texto: "[completar: notas de sabor, textura y final en boca]",
    },
    {
      titulo: "Maridaje",
      texto: "[completar: alimentos o preparaciones recomendadas]",
    },
  ],
  flotantes: [
    {
      src: "/flotante-jamaica.png",
      alt: "Flor de jamaica decorativa",
      clase: "right-[2%] top-[9%] w-24 opacity-30 blur-[2px] lg:w-32",
    },
    {
      src: "/flotante-jengibre.png",
      alt: "Raíz de jengibre decorativa",
      clase: "left-[3%] bottom-[15%] w-28 opacity-20 blur-[3px] lg:w-36",
    },
  ],
};

export const MARIDAJES = [
  {
    numero: "01",
    titulo: "[completar: idea de maridaje 01]",
    texto:
      "[completar: alimento o preparación que se tiene en casa y por qué funciona con los vinos]",
  },
  {
    numero: "02",
    titulo: "[completar: idea de maridaje 02]",
    texto:
      "[completar: alimento o preparación que se tiene en casa y por qué funciona con los vinos]",
  },
  {
    numero: "03",
    titulo: "[completar: idea de maridaje 03]",
    texto:
      "[completar: alimento o preparación que se tiene en casa y por qué funciona con los vinos]",
  },
];

/**
 * [completar] Redes sociales reales de la marca.
 * Ejemplo: { nombre: "Instagram", url: "https://instagram.com/..." }
 */
export const REDES: Array<{ nombre: string; url: string }> = [];
