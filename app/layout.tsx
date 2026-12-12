import type { Metadata, Viewport } from "next";
import { Arimo, Pinyon_Script, Trocchi } from "next/font/google";

import { Grano } from "@/components/kit/Grano";
import { ScrollSuave } from "@/components/ScrollSuave";
import { CarritoProvider } from "@/lib/carrito";

import "./globals.css";

const trocchi = Trocchi({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-trocchi",
  display: "swap",
});

const arimo = Arimo({
  subsets: ["latin"],
  variable: "--font-arimo",
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SENSORIAL · Vino artesanal de Medellín",
  description:
    "Vino artesanal hecho en Medellín desde 2020. Isabella Tinto y Jengibre y Flor de Jamaica: un viaje hacia tus sentidos en cada copa.",
  applicationName: "SENSORIAL",
  authors: [{ name: "SENSORIAL" }],
  openGraph: {
    title: "SENSORIAL · Vino artesanal de Medellín",
    description:
      "Isabella Tinto y Jengibre y Flor de Jamaica. Un viaje hacia tus sentidos en cada copa.",
    locale: "es_CO",
    siteName: "SENSORIAL",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "SENSORIAL · Vino artesanal de Medellín",
    description:
      "Isabella Tinto y Jengibre y Flor de Jamaica. Un viaje hacia tus sentidos en cada copa.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E0B0A",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${trocchi.variable} ${arimo.variable} ${pinyonScript.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-svh bg-negro font-cuerpo text-crema antialiased">
        <CarritoProvider>
          <ScrollSuave />
          {children}
          {/* Overlay de película: una sola instancia en toda la página. */}
          <Grano />
        </CarritoProvider>
      </body>
    </html>
  );
}
