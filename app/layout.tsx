import type { Metadata } from "next";
import { Archivo, Kode_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import Nav from "./components/Nav";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const kodeMono = Kode_Mono({
  variable: "--font-kode-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"
  ),
  title: {
    default: "VANTA SIGIL — Built with intention",
    template: "%s — VANTA SIGIL",
  },
  description:
    "Proyecto independiente de arte contemporáneo: tatuaje, apparel intervenido, prints y objetos 1/1. Buenos Aires, Argentina.",
  openGraph: {
    title: "VANTA SIGIL",
    description: "Built with intention. Arte contemporáneo / Tatuaje / Ropa / Objetos.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Vanta Sigil" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${archivo.variable} ${kodeMono.variable}`}>
      <body>
        <SmoothScroll />
        <Nav />
        {children}
      </body>
    </html>
  );
}
