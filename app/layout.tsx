import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Ecooap — Gestión de Residuos en la ciudad de Oaxaca",
  description: "Plataforma web progresiva para la gestión de residuos sólidos urbanos en Oaxaca de Juárez. Rutas en tiempo real, clasificación con IA y guías NOM-161.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}