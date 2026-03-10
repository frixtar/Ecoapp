"use client";
import dynamic from "next/dynamic";

// Leaflet no funciona en SSR, se carga solo en el cliente
const MapaRutas = dynamic(() => import("@/components/Maparutas"), {
  ssr: false,
  loading: () => (
    <div style={{
      height: "calc(100vh - 68px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f0fdf4",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      flexDirection: "column",
      gap: 16,
    }}>
      <div style={{ fontSize: 48 }}>🗺️</div>
      <p style={{ color: "#16a34a", fontWeight: 700, fontSize: 16 }}>Cargando mapa de Oaxaca...</p>
    </div>
  ),
});

export default function RutasPage() {
  return <MapaRutas />;
}