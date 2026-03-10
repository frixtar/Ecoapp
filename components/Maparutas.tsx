"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const RUTAS = [
  {
    id: "A-12",
    nombre: "Ruta A-12 — Centro Histórico Norte",
    color: "#22c55e",
    colorOscuro: "#15803d",
    estado: "EN PROGRESO",
    unidades: 3,
    total: 4,
    horario: "07:00 - 14:00",
    puntos: [
      [17.0732, -96.7266],
      [17.0748, -96.7254],
      [17.0761, -96.724],
      [17.0775, -96.7228],
      [17.0788, -96.7215],
      [17.0798, -96.72],
      [17.081, -96.7188],
      [17.082, -96.7175],
      [17.0808, -96.716],
      [17.0795, -96.7148],
      [17.078, -96.7135],
      [17.0765, -96.7148],
      [17.075, -96.716],
      [17.0738, -96.7172],
    ],
    paradas: [
      {
        pos: [17.0732, -96.7266],
        nombre: "Zócalo / Catedral",
        espera: "2 min",
      },
      { pos: [17.0775, -96.7228], nombre: "Sto. Domingo", espera: "18 min" },
      { pos: [17.082, -96.7175], nombre: "Jalatlaco", espera: "31 min" },
      {
        pos: [17.0738, -96.7172],
        nombre: "Mercado Benito Juárez",
        espera: "45 min",
      },
    ],
  },
  {
    id: "B-04",
    nombre: "Ruta B-04 — Colonia Reforma",
    color: "#f59e0b",
    colorOscuro: "#d97706",
    estado: "EN COLA",
    unidades: 1,
    total: 2,
    horario: "14:00 - 20:00",
    puntos: [
      [17.065, -96.718],
      [17.0638, -96.7165],
      [17.0625, -96.715],
      [17.0612, -96.7138],
      [17.06, -96.7125],
      [17.0615, -96.711],
      [17.063, -96.7098],
      [17.0645, -96.711],
      [17.0658, -96.7125],
      [17.067, -96.714],
      [17.066, -96.7155],
    ],
    paradas: [
      {
        pos: [17.065, -96.718],
        nombre: "Col. Reforma Norte",
        espera: "Inicio 14:00",
      },
      { pos: [17.06, -96.7125], nombre: "Parque Reforma", espera: "~14:25" },
      { pos: [17.066, -96.7155], nombre: "Col. Reforma Sur", espera: "~14:50" },
    ],
  },
  {
    id: "C-07",
    nombre: "Ruta C-07 — San Felipe del Agua",
    color: "#3b82f6",
    colorOscuro: "#1d4ed8",
    estado: "COMPLETADA",
    unidades: 2,
    total: 2,
    horario: "06:00 - 12:00",
    puntos: [
      [17.088, -96.73],
      [17.0868, -96.7285],
      [17.0855, -96.727],
      [17.0842, -96.7258],
      [17.083, -96.7245],
      [17.0845, -96.723],
      [17.0858, -96.7218],
      [17.087, -96.723],
      [17.0882, -96.7245],
    ],
    paradas: [
      {
        pos: [17.088, -96.73],
        nombre: "San Felipe Norte",
        espera: "Completada",
      },
      {
        pos: [17.083, -96.7245],
        nombre: "San Felipe Centro",
        espera: "Completada",
      },
      {
        pos: [17.0882, -96.7245],
        nombre: "San Felipe Sur",
        espera: "Completada",
      },
    ],
  },
];

export default function MapaRutas() {
  const mapRef = useRef<any>(null);
  const mapInstanceRef = useRef<any>(null);
  const camionMarkerRef = useRef<any>(null);
  const animFrameRef = useRef<any>(null);
  const [rutaActiva, setRutaActiva] = useState(0);
  const [camionIdx, setCamionIdx] = useState(0);
  const [simulando, setSimulando] = useState(false);
  const [paradaSeleccionada, setParadaSeleccionada] = useState<any>(null);
  const layersRef = useRef<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (mapInstanceRef.current) return;

    import("leaflet").then((L) => {
      // Fix default icon
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      });
      if (mapRef.current && (mapRef.current as any)._leaflet_id) {
        (mapRef.current as any)._leaflet_id = null;
      }
      const map = L.map(mapRef.current!, {
        center: [17.0732, -96.7266],
        zoom: 14,
        zoomControl: false,
      });

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution: "© OpenStreetMap © CARTO",
          maxZoom: 19,
        },
      ).addTo(map);

      L.control.zoom({ position: "bottomright" }).addTo(map);

      mapInstanceRef.current = map;
      renderRutas(L, map, 0);
    });

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const renderRutas = (L: any, map: any, activaIdx: number) => {
    layersRef.current.forEach((l) => l.remove());
    layersRef.current = [];

    RUTAS.forEach((ruta, idx) => {
      const isActiva = idx === activaIdx;
      const opacidad = isActiva ? 1 : 0.35;

      // Línea de ruta
      const polyline = L.polyline(ruta.puntos, {
        color: ruta.color,
        weight: isActiva ? 5 : 3,
        opacity: opacidad,
        dashArray: ruta.estado === "EN COLA" ? "8, 6" : null,
      }).addTo(map);
      layersRef.current.push(polyline);

      // Paradas
      ruta.paradas.forEach((parada) => {
        const icon = L.divIcon({
          className: "",
          html: `<div style="
            width:${isActiva ? 14 : 10}px; height:${isActiva ? 14 : 10}px;
            background:${ruta.color}; border:3px solid white;
            border-radius:50%; box-shadow:0 2px 8px rgba(0,0,0,0.25);
            opacity:${opacidad};
          "></div>`,
          iconSize: [14, 14],
          iconAnchor: [7, 7],
        });
        const marker = L.marker(parada.pos, { icon }).addTo(map).bindPopup(`
            <div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:160px">
              <p style="font-weight:700;font-size:14px;margin:0 0 4px;color:#14532d">${parada.nombre}</p>
              <p style="font-size:12px;color:#6b7280;margin:0">🕐 ${parada.espera}</p>
              <p style="font-size:11px;color:${ruta.color};font-weight:600;margin:4px 0 0">${ruta.nombre}</p>
            </div>
          `);
        layersRef.current.push(marker);
      });
    });
  };

  const cambiarRuta = (idx: number) => {
    setRutaActiva(idx);
    setCamionIdx(0);
    setSimulando(false);
    setParadaSeleccionada(null);
    if (animFrameRef.current) {
      clearTimeout(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (camionMarkerRef.current) {
      camionMarkerRef.current.remove();
      camionMarkerRef.current = null;
    }
    import("leaflet").then((L) => {
      renderRutas(L, mapInstanceRef.current, idx);
      const puntos = RUTAS[idx].puntos;
      mapInstanceRef.current.flyTo(puntos[0] as any, 15, { duration: 1 });
    });
  };
  const simulandoRef = useRef(false);
  const iniciarSimulador = () => {
    if (simulandoRef.current) {
      simulandoRef.current = false;
      setSimulando(false);
      if (animFrameRef.current) {
        clearTimeout(animFrameRef.current);
        animFrameRef.current = null;
      }
      if (camionMarkerRef.current) {
        camionMarkerRef.current.remove();
        camionMarkerRef.current = null;
      }
      return;
    }
    simulandoRef.current = true;
    setSimulando(true);
    const ruta = RUTAS[rutaActiva];
    const puntos = ruta.puntos;
    let idx = camionIdx;

    import("leaflet").then((L) => {
      if (!camionMarkerRef.current) {
        const icon = L.divIcon({
          className: "",
          html: `<div style="
            width:32px; height:32px;
            background:${ruta.color};
            border:3px solid white;
            border-radius:50%;
            display:flex; align-items:center; justify-content:center;
            font-size:16px;
            box-shadow:0 4px 16px rgba(0,0,0,0.3);
            animation: pulse 1.5s ease-in-out infinite;
          ">🚛</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        });
        camionMarkerRef.current = L.marker(puntos[idx] as any, { icon }).addTo(
          mapInstanceRef.current,
        );
      }

      const mover = () => {
        if (!simulandoRef.current) return;
        if (!mapInstanceRef.current) {
          simulandoRef.current = false;
          setSimulando(false);
          return;
        }
        if (!camionMarkerRef.current) {
          simulandoRef.current = false;
          setSimulando(false);
          return;
        }
        try {
          idx = (idx + 1) % puntos.length;
          setCamionIdx(idx);
          camionMarkerRef.current.setLatLng(puntos[idx] as any);
          mapInstanceRef.current.panTo(puntos[idx] as any, {
            animate: true,
            duration: 0.5,
          });
          animFrameRef.current = setTimeout(mover, 800);
        } catch (e) {
          setSimulando(false);
          camionMarkerRef.current = null;
        }
      };
      animFrameRef.current = setTimeout(mover, 800);
    });
  };

  const ruta = RUTAS[rutaActiva];
  const progreso = Math.round((camionIdx / (ruta.puntos.length - 1)) * 100);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,0.5)} 50%{box-shadow:0 0 0 10px rgba(34,197,94,0)} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .mapa-root {
  display: flex; height: calc(100vh - 68px);
        .mapa-sidebar {
  width: 340px; flex-shrink: 0;
  background: white;
  border-right: 1px solid #e5e7eb;
  display: flex; flex-direction: column;
  overflow: hidden;
  z-index: 10;
}
.sidebar-header {
  padding: 20px 20px 16px;
  border-bottom: 1px solid #f3f4f6;
  padding-top: 16px;
}

        .sidebar-title { font-size: 17px; font-weight: 800; color: #14532d; margin: 0 0 2px; }
        .sidebar-sub { font-size: 12px; color: #9ca3af; margin: 0; }
        .live-dot {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(34,197,94,0.1); color: #16a34a;
          font-size: 11px; font-weight: 700; padding: 4px 10px;
          border-radius: 50px; margin-bottom: 10px;
        }
        .live-dot::before { content:''; width:7px; height:7px; background:#22c55e; border-radius:50%; animation:pulse 1.5s ease-in-out infinite; }
        .rutas-list { padding: 12px; flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; }
        .ruta-item {
          padding: 14px; border-radius: 14px; cursor: pointer;
          border: 2px solid transparent; transition: all 0.2s;
          background: #f9fafb;
        }
        .ruta-item:hover { background: #f0fdf4; border-color: rgba(34,197,94,0.2); }
        .ruta-item.activa { background: #f0fdf4; border-color: #22c55e; }
        .ruta-item-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
        .ruta-badge {
          font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 50px;
          letter-spacing: 0.5px;
        }
        .ruta-nombre { font-size: 13px; font-weight: 700; color: #111827; margin: 0 0 4px; }
        .ruta-meta { font-size: 11px; color: #9ca3af; display: flex; gap: 10px; }
        .ruta-progress { height: 4px; background: #e5e7eb; border-radius: 4px; margin-top: 10px; overflow: hidden; }
        .ruta-progress-bar { height: 100%; border-radius: 4px; transition: width 0.5s; }
        .simulador-panel {
          padding: 16px; border-top: 1px solid #f3f4f6;
          background: white;
        }
        .sim-title { font-size: 12px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.8px; margin: 0 0 12px; }
        .sim-btn {
          width: 100%; padding: 12px; border: none; border-radius: 12px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 14px; font-weight: 700; cursor: pointer;
          transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .sim-btn.start { background: linear-gradient(135deg, #16a34a, #22c55e); color: white; box-shadow: 0 4px 16px rgba(34,197,94,0.35); }
        .sim-btn.stop { background: #fef2f2; color: #dc2626; border: 2px solid #fecaca; }
        .sim-progress { margin-top: 12px; }
        .sim-progress-label { display: flex; justify-content: space-between; font-size: 11px; color: #9ca3af; margin-bottom: 6px; }
        .stats-row { display: flex; gap: 8px; margin-top: 12px; }
        .stat-box { flex: 1; background: #f9fafb; border-radius: 10px; padding: 10px; text-align: center; }
        .stat-val { font-size: 16px; font-weight: 800; color: #16a34a; }
        .stat-lab { font-size: 10px; color: #9ca3af; margin-top: 2px; }
        .mapa-container { flex: 1; position: relative; }
        #mapa { width: 100%; height: 100%; }
        .mapa-legend {
          position: absolute; bottom: 20px; left: 20px; z-index: 999;
          background: white; border-radius: 14px; padding: 14px 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1); min-width: 180px;
        }
        .legend-title { font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.8px; margin: 0 0 10px; }
        .legend-item { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 12px; color: #374151; }
        .legend-line { width: 20px; height: 3px; border-radius: 3px; }
        @media (max-width: 768px) {
          .mapa-root { flex-direction: column; }
          .mapa-sidebar { width: 100%; height: 280px; border-right: none; border-bottom: 1px solid #e5e7eb; }
        }
      `}</style>

      <div className="mapa-root">
        {/* Sidebar */}
        <div className="mapa-sidebar">
          <div className="sidebar-header">
            <button
              onClick={() => router.push("/")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 600,
                color: "#6b7280",
                textDecoration: "none",
                marginBottom: 10,
                padding: "6px 10px",
                borderRadius: 8,
                background: "#f3f4f6",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
                position: "relative",
                zIndex: 50,
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "#e5e7eb")
              }
              onMouseOut={(e) => (e.currentTarget.style.background = "#f3f4f6")}
            >
              ← Volver al inicio
            </button>
            <div className="live-dot">EN VIVO</div>
            <h2 className="sidebar-title">Rutas de Recolección</h2>
            <p className="sidebar-sub">
              Oaxaca de Juárez ·{" "}
              {new Date().toLocaleDateString("es-MX", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
          </div>

          <div className="rutas-list">
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
                padding: "4px 4px 0",
              }}
            >
              RUTAS ACTIVAS
            </p>
            {RUTAS.map((r, idx) => {
              const isActiva = idx === rutaActiva;
              const estadoColores: Record<
                string,
                { bg: string; color: string }
              > = {
                "EN PROGRESO": { bg: "rgba(34,197,94,0.12)", color: "#16a34a" },
                "EN COLA": { bg: "rgba(245,158,11,0.12)", color: "#d97706" },
                COMPLETADA: { bg: "rgba(107,114,128,0.12)", color: "#6b7280" },
              };
              const ec = estadoColores[r.estado];
              return (
                <div
                  key={r.id}
                  className={`ruta-item ${isActiva ? "activa" : ""}`}
                  onClick={() => cambiarRuta(idx)}
                >
                  <div className="ruta-item-top">
                    <span
                      style={{ fontSize: 13, fontWeight: 800, color: r.color }}
                    >
                      Ruta {r.id}
                    </span>
                    <span
                      className="ruta-badge"
                      style={{ background: ec.bg, color: ec.color }}
                    >
                      {r.estado}
                    </span>
                  </div>
                  <p className="ruta-nombre">
                    {r.nombre.split("—")[1]?.trim()}
                  </p>
                  <div className="ruta-meta">
                    <span>
                      🚛 {r.unidades}/{r.total} unidades
                    </span>
                    <span>🕐 {r.horario}</span>
                  </div>
                  {isActiva && (
                    <div className="ruta-progress">
                      <div
                        className="ruta-progress-bar"
                        style={{ width: `${progreso}%`, background: r.color }}
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Paradas de la ruta activa */}
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.8px",
                padding: "8px 4px 0",
              }}
            >
              PARADAS — {ruta.id}
            </p>
            {ruta.paradas.map((p, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 12px",
                  background: "#f9fafb",
                  borderRadius: 10,
                  animation: "fadeIn 0.3s ease forwards",
                  animationDelay: `${i * 0.05}s`,
                  opacity: 0,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: ruta.color,
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#111827",
                    }}
                  >
                    {p.nombre}
                  </p>
                  <p style={{ margin: 0, fontSize: 11, color: "#9ca3af" }}>
                    🕐 {p.espera}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Panel simulador */}
          <div className="simulador-panel">
            <p className="sim-title">Simulador GPS</p>
            <button
              className={`sim-btn ${simulando ? "stop" : "start"}`}
              onClick={iniciarSimulador}
            >
              {simulando ? "⏹ Detener simulación" : "▶ Iniciar simulación"}
            </button>
            {simulando && (
              <div className="sim-progress">
                <div className="sim-progress-label">
                  <span>Progreso de ruta</span>
                  <span>{progreso}%</span>
                </div>
                <div
                  style={{
                    height: 6,
                    background: "#e5e7eb",
                    borderRadius: 6,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${progreso}%`,
                      background: ruta.color,
                      borderRadius: 6,
                      transition: "width 0.5s",
                    }}
                  />
                </div>
              </div>
            )}
            <div className="stats-row">
              <div className="stat-box">
                <p className="stat-val">94%</p>
                <p className="stat-lab">Eficiencia</p>
              </div>
              <div className="stat-box">
                <p className="stat-val">8/12</p>
                <p className="stat-lab">Unidades</p>
              </div>
              <div className="stat-box">
                <p className="stat-val">1.2T</p>
                <p className="stat-lab">CO₂ ahorrado</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mapa */}
        <div className="mapa-container">
          <div id="mapa" ref={mapRef} />
          <div className="mapa-legend">
            <p className="legend-title">Leyenda</p>
            {RUTAS.map((r) => (
              <div key={r.id} className="legend-item">
                <div
                  className="legend-line"
                  style={{
                    background: r.color,
                    borderBottom:
                      r.estado === "EN COLA" ? `2px dashed ${r.color}` : "none",
                  }}
                />
                <span>
                  {r.id} · {r.estado}
                </span>
              </div>
            ))}
            <div
              className="legend-item"
              style={{
                marginTop: 6,
                borderTop: "1px solid #f3f4f6",
                paddingTop: 6,
              }}
            >
              <span style={{ fontSize: 16 }}>🚛</span>
              <span>Camión recolector</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
