import type { Metadata, Viewport } from "next";
import { Arimo, Trocchi } from "next/font/google";

import { Grano } from "@/components/kit/Grano";
import { ScrollSuave } from "@/components/ScrollSuave";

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

export const metadata: Metadata = {
  title: "SENSORIAL · Vino artesanal de Medellín",
  description:
    "Vino artesanal hecho en Medellín desde 2020. Isabella Tinto y Jengibre Flor de Jamaica: cada copa es un viaje hacia tus sentidos.",
  applicationName: "SENSORIAL",
  authors: [{ name: "SENSORIAL" }],
  openGraph: {
    title: "SENSORIAL · Vino artesanal de Medellín",
    description:
      "Isabella Tinto y Jengibre Flor de Jamaica. Un viaje por los sentidos.",
    locale: "es_CO",
    siteName: "SENSORIAL",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "SENSORIAL · Vino artesanal de Medellín",
    description:
      "Isabella Tinto y Jengibre Flor de Jamaica. Un viaje por los sentidos.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E0B0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${trocchi.variable} ${arimo.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-svh bg-negro font-cuerpo text-crema antialiased">
        <ScrollSuave />
        {children}
        {/* Overlay de película: una sola instancia en toda la página. */}
        <Grano />
      </body>
    </html>
  );
}
