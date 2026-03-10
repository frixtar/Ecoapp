import Link from "next/link";

export default function Home() {
  const categorias = [
    {
      emoji: "🍂",
      titulo: "Orgánico",
      desc: "Restos de comida, cáscaras, residuos de jardín y materiales biodegradables.",
      color: "#92400e",
      bg: "#fef3c7",
      border: "#fcd34d",
      tag: "Contenedor café",
    },
    {
      emoji: "♻️",
      titulo: "Inorgánico Reciclable",
      desc: "Papel, cartón, plástico PET, vidrio, metales y latas limpias.",
      color: "#1d4ed8",
      bg: "#eff6ff",
      border: "#93c5fd",
      tag: "Contenedor azul",
    },
    {
      emoji: "☣️",
      titulo: "Peligrosos",
      desc: "Pilas, medicamentos, aceites, químicos domésticos y residuos tóxicos.",
      color: "#dc2626",
      bg: "#fef2f2",
      border: "#fca5a5",
      tag: "Centro especializado",
    },
    {
      emoji: "🖥️",
      titulo: "Manejo Especial",
      desc: "Electrónicos, llantas, muebles y residuos de construcción.",
      color: "#7c3aed",
      bg: "#f5f3ff",
      border: "#c4b5fd",
      tag: "Punto ECOOAP",
    },
  ];

  const pasos = [
    {
      num: "01",
      icon: "📍",
      titulo: "Consulta las rutas",
      desc: "Abre el mapa interactivo y encuentra cuándo pasará el camión recolector por tu colonia en tiempo real.",
    },
    {
      num: "02",
      icon: "🗂️",
      titulo: "Clasifica tus residuos",
      desc: "Usa nuestro buscador o la cámara con IA para identificar cada residuo y saber exactamente dónde depositarlo.",
    },
    {
      num: "03",
      icon: "🔔",
      titulo: "Recibe alertas",
      desc: "Activa las notificaciones y te avisamos cuando el camión esté a minutos de tu hogar.",
    },
  ];

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; color: #111827; background: #fff; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes blob { 0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%} 50%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%} }
        .fade1{animation:fadeUp 0.7s ease 0.1s both}
        .fade2{animation:fadeUp 0.7s ease 0.25s both}
        .fade3{animation:fadeUp 0.7s ease 0.4s both}
        .fade4{animation:fadeUp 0.7s ease 0.55s both}
        .hero {
          min-height: 100vh;
          background: linear-gradient(160deg, #f0fdf4 0%, #dcfce7 40%, #bbf7d0 100%);
          position: relative; overflow: hidden;
          display: flex; align-items: center;
          padding: 100px 24px 60px;
        }
        .hero-blob1 {
          position: absolute; top: -80px; right: -80px;
          width: 520px; height: 520px;
          background: radial-gradient(circle, rgba(34,197,94,0.18) 0%, transparent 70%);
          animation: blob 8s ease-in-out infinite;
        }
        .hero-blob2 {
          position: absolute; bottom: -120px; left: -60px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(22,163,74,0.12) 0%, transparent 70%);
          animation: blob 10s ease-in-out infinite reverse;
        }
        .hero-dots {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(22,163,74,0.15) 1px, transparent 1px);
          background-size: 32px 32px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 80%);
        }
        .hero-inner {
          max-width: 1200px; margin: 0 auto; width: 100%;
          display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;
          position: relative; z-index: 1;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(22,163,74,0.1); border: 1px solid rgba(22,163,74,0.25);
          color: #15803d; font-size: 13px; font-weight: 600;
          padding: 6px 14px; border-radius: 50px;
          margin-bottom: 20px;
        }
        .hero-badge span { width:7px; height:7px; background:#22c55e; border-radius:50%; animation: float 2s ease-in-out infinite; }
        .hero-h1 {
          font-size: clamp(36px, 5vw, 58px);
          font-weight: 800; line-height: 1.1;
          color: #14532d; letter-spacing: -1.5px;
          margin-bottom: 20px;
        }
        .hero-h1 em { font-style: normal; color: #16a34a; }
        .hero-p {
          font-size: 17px; color: #4b5563; line-height: 1.7;
          margin-bottom: 36px; max-width: 480px;
        }
        .hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
        .btn-green {
          display: inline-flex; align-items: center; gap: 8px;
          background: linear-gradient(135deg, #16a34a, #22c55e);
          color: white; text-decoration: none;
          font-size: 15px; font-weight: 600;
          padding: 14px 28px; border-radius: 50px;
          box-shadow: 0 4px 20px rgba(34,197,94,0.4);
          transition: all 0.25s;
        }
        .btn-green:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(34,197,94,0.5); }
        .btn-outline {
          display: inline-flex; align-items: center; gap: 8px;
          background: white; color: #16a34a;
          border: 2px solid rgba(22,163,74,0.3);
          text-decoration: none; font-size: 15px; font-weight: 600;
          padding: 13px 26px; border-radius: 50px;
          transition: all 0.25s;
        }
        .btn-outline:hover { border-color: #22c55e; background: rgba(22,163,74,0.05); }
        .hero-card {
          background: white; border-radius: 24px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.1), 0 4px 16px rgba(0,0,0,0.06);
          overflow: hidden; animation: float 4s ease-in-out infinite;
        }
        .hero-card-header {
          background: linear-gradient(135deg, #14532d, #15803d);
          padding: 20px 24px;
          display: flex; align-items: center; gap: 12px;
        }
        .hero-card-header h3 { color: white; font-size: 15px; font-weight: 700; }
        .hero-card-header p { color: rgba(255,255,255,0.7); font-size: 12px; }
        .hero-card-body { padding: 20px 24px; display: flex; flex-direction: column; gap: 12px; }
        .route-item {
          display: flex; align-items: center; gap: 12px;
          padding: 12px 14px; border-radius: 12px;
          background: #f9fafb; border: 1px solid #f3f4f6;
        }
        .route-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .route-info { flex: 1; }
        .route-info p { font-size: 13px; font-weight: 600; color: #111827; }
        .route-info span { font-size: 11px; color: #6b7280; }
        .route-time { font-size: 13px; font-weight: 700; color: #16a34a; }
        .section { padding: 96px 24px; }
        .section-inner { max-width: 1200px; margin: 0 auto; }
        .section-label {
          display: inline-block;
          background: rgba(22,163,74,0.08); color: #15803d;
          font-size: 12px; font-weight: 700; letter-spacing: 1.5px;
          text-transform: uppercase; padding: 6px 14px; border-radius: 50px;
          margin-bottom: 16px;
        }
        .section-title {
          font-size: clamp(28px, 4vw, 42px); font-weight: 800;
          color: #14532d; letter-spacing: -1px;
          line-height: 1.15; margin-bottom: 16px;
        }
        .section-sub { font-size: 16px; color: #6b7280; line-height: 1.7; max-width: 560px; }
        .cats-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px; margin-top: 56px;
        }
        .cat-card {
          padding: 28px; border-radius: 20px;
          border: 1.5px solid; transition: all 0.25s; cursor: default;
        }
        .cat-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.08); }
        .cat-emoji { font-size: 36px; margin-bottom: 16px; display: block; }
        .cat-tag {
          display: inline-block; font-size: 11px; font-weight: 700;
          padding: 4px 10px; border-radius: 50px; margin-bottom: 10px;
          border: 1px solid;
        }
        .cat-title { font-size: 18px; font-weight: 700; margin-bottom: 8px; }
        .cat-desc { font-size: 14px; line-height: 1.6; color: #6b7280; }
        .how-section { background: #f9fafb; }
        .how-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 32px; margin-top: 56px;
        }
        .how-card {
          background: white; border-radius: 20px; padding: 32px;
          border: 1px solid #f3f4f6;
          box-shadow: 0 2px 12px rgba(0,0,0,0.04);
          transition: all 0.25s;
        }
        .how-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.08); }
        .how-num {
          font-size: 13px; font-weight: 800; color: #22c55e;
          letter-spacing: 1px; margin-bottom: 16px;
        }
        .how-icon { font-size: 32px; margin-bottom: 16px; display: block; }
        .how-title { font-size: 18px; font-weight: 700; color: #14532d; margin-bottom: 10px; }
        .how-desc { font-size: 14px; color: #6b7280; line-height: 1.7; }
        .cta-section {
          background: linear-gradient(135deg, #14532d 0%, #15803d 50%, #166534 100%);
          padding: 96px 24px; text-align: center;
          position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 28px 28px;
        }
        .cta-inner { position: relative; z-index: 1; }
        .cta-title { font-size: clamp(28px, 4vw, 44px); font-weight: 800; color: white; margin-bottom: 16px; letter-spacing: -1px; }
        .cta-sub { font-size: 17px; color: rgba(255,255,255,0.75); margin-bottom: 40px; }
        .footer {
          background: #111827; padding: 48px 24px;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .footer-inner {
          max-width: 1200px; margin: 0 auto;
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 16px;
        }
        .footer-logo { display: flex; align-items: center; gap: 8px; }
        .footer-logo span { color: white; font-weight: 700; font-size: 16px; }
        .footer-links { display: flex; gap: 24px; flex-wrap: wrap; }
        .footer-links a { color: #9ca3af; font-size: 13px; text-decoration: none; transition: color 0.2s; }
        .footer-links a:hover { color: #22c55e; }
        .footer-copy { color: #6b7280; font-size: 12px; width: 100%; text-align: center; margin-top: 24px; border-top: 1px solid #1f2937; padding-top: 24px; }
        @media (max-width: 768px) {
          .hero-inner { grid-template-columns: 1fr; gap: 40px; }
          .hero-card { display: none; }
        }
      `}</style>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* HERO */}
      <section className="hero">
        <div className="hero-dots" />
        <div className="hero-blob1" />
        <div className="hero-blob2" />
        <div className="hero-inner">
          <div>
            <div className="fade1">
              <div className="hero-badge">
                <span /> Sistema activo en Oaxaca de Juárez
              </div>
            </div>
            <h1 className="hero-h1 fade2">
              Gestiona tus residuos.<br />
              <em>Cuida Oaxaca.</em>
            </h1>
            <p className="hero-p fade3">
              Plataforma digital que te ayuda a clasificar tus residuos correctamente,
              consultar las rutas de recolección en tiempo real y contribuir a una ciudad más limpia.
            </p>
            <div className="hero-btns fade4">
              <Link href="/rutas" className="btn-green">
                📍 Ver rutas en vivo
              </Link>
              <Link href="/clasificacion" className="btn-outline">
                ♻️ Clasificar residuo
              </Link>
            </div>
          </div>

          {/* Mini dashboard card */}
          <div className="fade4">
            <div className="hero-card">
              <div className="hero-card-header">
                <span style={{ fontSize: 28 }}>🗺️</span>
                <div>
                  <h3>Ecooap Tracker</h3>
                  <p>Monitor de rutas en tiempo real</p>
                </div>
              </div>
              <div className="hero-card-body">
                <p style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", letterSpacing: "0.8px", textTransform: "uppercase" }}>Próximas llegadas</p>
                {[
                  { nombre: "Zócalo / Catedral", unidad: "Unidad C-04 • Recolección General", tiempo: "2 min", color: "#22c55e" },
                  { nombre: "Santo Domingo", unidad: "Unidad C-04 • Pendiente", tiempo: "18 min", color: "#f59e0b" },
                  { nombre: "Barrio de Jalatlaco", unidad: "Unidad C-04 • Pendiente", tiempo: "31 min", color: "#e5e7eb" },
                ].map((r, i) => (
                  <div className="route-item" key={i}>
                    <div className="route-dot" style={{ background: r.color }} />
                    <div className="route-info">
                      <p>{r.nombre}</p>
                      <span>{r.unidad}</span>
                    </div>
                    <span className="route-time">{r.tiempo}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0 0", borderTop: "1px solid #f3f4f6" }}>
                  {[["94%", "Eficiencia"], ["8/12", "Unidades"], ["1.2T", "CO₂ ahorrado"]].map(([val, lab]) => (
                    <div key={lab} style={{ textAlign: "center" }}>
                      <p style={{ fontSize: 16, fontWeight: 800, color: "#16a34a" }}>{val}</p>
                      <p style={{ fontSize: 11, color: "#9ca3af" }}>{lab}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="section">
        <div className="section-inner">
          <span className="section-label">Clasificación NOM-161</span>
          <h2 className="section-title">¿Qué tipo de<br />residuo tienes?</h2>
          <p className="section-sub">
            Basado en la norma oficial mexicana NOM-161-SEMARNAT-2011, clasifica correctamente
            cada residuo para maximizar el reciclaje en Oaxaca.
          </p>
          <div className="cats-grid">
            {categorias.map((c) => (
              <div key={c.titulo} className="cat-card" style={{ background: c.bg, borderColor: c.border }}>
                <span className="cat-emoji">{c.emoji}</span>
                <span className="cat-tag" style={{ background: c.bg, borderColor: c.border, color: c.color }}>{c.tag}</span>
                <p className="cat-title" style={{ color: c.color }}>{c.titulo}</p>
                <p className="cat-desc">{c.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/clasificacion" className="btn-green" style={{ display: "inline-flex" }}>
              🔍 Ver catálogo completo
            </Link>
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="section how-section">
        <div className="section-inner">
          <span className="section-label">Cómo funciona</span>
          <h2 className="section-title">Tres pasos para<br />una Oaxaca más limpia</h2>
          <p className="section-sub">
            Desde consultar las rutas hasta recibir alertas cuando el camión está cerca, todo en un solo lugar.
          </p>
          <div className="how-grid">
            {pasos.map((p) => (
              <div key={p.num} className="how-card">
                <p className="how-num">PASO {p.num}</p>
                <span className="how-icon">{p.icon}</span>
                <h3 className="how-title">{p.titulo}</h3>
                <p className="how-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <h2 className="cta-title">¿Listo para clasificar<br />tu primer residuo?</h2>
          <p className="cta-sub">Usa nuestra IA para identificar cualquier objeto y saber exactamente qué hacer con él.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/clasificacion" style={{ background: "white", color: "#16a34a", textDecoration: "none", fontWeight: 700, fontSize: 15, padding: "14px 32px", borderRadius: 50, display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 4px 20px rgba(0,0,0,0.2)", transition: "all 0.2s", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              🤖 Clasificar con IA
            </Link>
            <Link href="/rutas" style={{ background: "rgba(255,255,255,0.12)", color: "white", border: "2px solid rgba(255,255,255,0.3)", textDecoration: "none", fontWeight: 600, fontSize: 15, padding: "13px 28px", borderRadius: 50, display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              📍 Ver rutas
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">
            <span style={{ fontSize: 22 }}>♻️</span>
            <span>Ecooap</span>
          </div>
          <div className="footer-links">
            <a href="#">Mapa Interactivo</a>
            <a href="#">Guía de Clasificación</a>
            <a href="#">Política de Privacidad</a>
            <a href="#">Términos de Uso</a>
          </div>
        </div>
        <p className="footer-copy">© 2026 Ecooap — Instituto Tecnológico de Oaxaca · Todos los derechos reservados.</p>
      </footer>
    </>
  );
}