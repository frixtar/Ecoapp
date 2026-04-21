import EcoScanIA from "@/components/EcoScanIA";


export default function ClasificacionPage() {
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .page-root { background:#f9fafb; min-height:100vh; padding-top:68px; font-family:'Plus Jakarta Sans',sans-serif; }
        .hero-clasi {
          background:linear-gradient(135deg,#f0fdf4 0%,#dcfce7 100%);
          padding:48px 24px 40px; text-align:center;
          border-bottom:1px solid #e5e7eb;
        }
        .hero-clasi h1 { font-size:clamp(26px,4vw,40px); font-weight:800; color:#14532d; margin:0 0 10px; letter-spacing:-1px; }
        .hero-clasi p { font-size:16px; color:#4b5563; margin:0; max-width:560px; margin:0 auto; line-height:1.6; }
        .content-grid {
          max-width:1200px; margin:0 auto; padding:40px 24px;
          display:grid; grid-template-columns:1fr 1fr; gap:32px; align-items:start;
        }
        .section-card { background:white; border-radius:24px; border:1.5px solid #e5e7eb; overflow:hidden; }
        .section-header { padding:20px 24px; border-bottom:1px solid #f3f4f6; }
        .section-title { font-size:17px; font-weight:800; color:#14532d; margin:0 0 4px; }
        .section-sub { font-size:13px; color:#9ca3af; margin:0; }
        .section-body { padding:24px; }
        .nom-badge { display:inline-flex; align-items:center; gap:6px; background:rgba(22,163,74,0.08); color:#15803d; font-size:11px; font-weight:700; padding:4px 10px; border-radius:50px; margin-bottom:12px; letter-spacing:0.5px; }
        .catalogo-section { max-width:1200px; margin:0 auto; padding:0 24px 64px; }
        .catalogo-title { font-size:22px; font-weight:800; color:#14532d; margin:0 0 6px; }
        .catalogo-sub { font-size:14px; color:#6b7280; margin:0 0 28px; }
        .catalogo-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:16px; }
        .cat-card { border-radius:18px; border:1.5px solid; padding:20px; transition:all 0.2s; }
        .cat-card:hover { transform:translateY(-3px); box-shadow:0 8px 32px rgba(0,0,0,0.08); }
        .cat-header { display:flex; align-items:center; gap:10px; margin-bottom:14px; }
        .cat-emoji-box { width:42px; height:42px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:22px; }
        .cat-name { font-size:15px; font-weight:700; }
        .cat-contenedor { font-size:11px; font-weight:600; opacity:0.7; margin-top:2px; }
        .cat-ejemplos { display:flex; flex-wrap:wrap; gap:6px; }
        .ejemplo-tag { font-size:11px; padding:4px 10px; border-radius:50px; font-weight:500; background:rgba(0,0,0,0.05); }
        @media (max-width:768px) {
          .content-grid { grid-template-columns:1fr; }
        }
      `}</style>

      <div className="page-root">
        {/* Hero */}
        <div className="hero-clasi">
          <div className="nom-badge">📋 NOM-161-SEMARNAT-2011</div>
          <h1>Clasifica tus residuos<br />correctamente en Oaxaca</h1>
          <p>Usa la IA para identificar cualquier objeto o consulta nuestro catálogo basado en la normativa oficial mexicana.</p>
        </div>

        {/* Grid principal */}
        <div className="content-grid">

          {/* EcoScan IA */}
          <div className="section-card">
            <div className="section-header">
              <p className="section-title">🤖 EcoScan IA</p>
              <p className="section-sub">Fotografía un residuo y la IA lo clasifica automáticamente</p>
            </div>
            <div className="section-body">
              <EcoScanIA />
            </div>
          </div>

          {/* Cómo separar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="section-card">
              <div className="section-header">
                <p className="section-title">📍 Puntos de acopio en Oaxaca</p>
                <p className="section-sub">Centros oficiales de reciclaje y disposición</p>
              </div>
              <div className="section-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { nombre: "CIRRSU", desc: "Centro Integral de Reciclaje y RSU", direccion: "Carretera a San Felipe del Agua", tipo: "♻️ Reciclables generales", color: "#16a34a" },
                  { nombre: "Punto Limpio Centro", desc: "Recolección de electrónicos y pilas", direccion: "Macedonio Alcalá, Centro Histórico", tipo: "🖥️ Electrónicos y peligrosos", color: "#7c3aed" },
                  { nombre: "Módulo Reforma", desc: "Recolección separada de orgánicos", direccion: "Blvd. Presidente Juárez, Reforma", tipo: "🍂 Orgánicos e Inorgánicos", color: "#d97706" },
                ].map((p, i) => (
                  <div key={i} style={{ padding: "14px 16px", background: "#f9fafb", borderRadius: 14, border: "1px solid #f3f4f6" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#111827" }}>{p.nombre}</p>
                      <span style={{ fontSize: 11, fontWeight: 600, color: p.color, background: `${p.color}15`, padding: "3px 8px", borderRadius: 50 }}>{p.tipo}</span>
                    </div>
                    <p style={{ margin: "0 0 2px", fontSize: 12, color: "#6b7280" }}>{p.desc}</p>
                    <p style={{ margin: 0, fontSize: 11, color: "#9ca3af" }}>📍 {p.direccion}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-card">
              <div className="section-header">
                <p className="section-title">💡 Reglas de oro del reciclaje</p>
                <p className="section-sub">Antes de depositar tu residuo</p>
              </div>
              <div className="section-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { icon: "🚿", tip: "Limpia y seca", desc: "Enjuaga envases de vidrio, plástico y metal antes de reciclar." },
                  { icon: "✂️", tip: "Aplasta y dobla", desc: "Comprime botellas PET y dobla cajas para ahorrar espacio." },
                  { icon: "🔩", tip: "Separa materiales", desc: "Las tapas son plástico diferente. Sepáralas de las botellas." },
                  { icon: "🛢️", tip: "Aceite de cocina", desc: "Nunca al drenaje. Llévalo al CIRRSU o puntos especiales." },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 20, flexShrink: 0 }}>{r.icon}</span>
                    <div>
                      <p style={{ margin: "0 0 2px", fontSize: 13, fontWeight: 700, color: "#111827" }}>{r.tip}</p>
                      <p style={{ margin: 0, fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}