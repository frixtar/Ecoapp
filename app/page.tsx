import Link from "next/link";
import "./estilos/principal.css";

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
    <div className="landing-wrapper">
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
                <p className="tracker-label">Próximas llegadas</p>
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
                <div className="tracker-stats">
                  {[["94%", "Eficiencia"], ["8/12", "Unidades"], ["1.2T", "CO₂ ahorrado"]].map(([val, lab]) => (
                    <div key={lab} className="stat-box">
                      <p className="stat-val">{val}</p>
                      <p className="stat-lab">{lab}</p>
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
          <div className="text-center mt-10">
            <Link href="/catalogo" className="btn-green">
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
          <div className="cta-btns">
            <Link href="/clasificacion" className="btn-cta-white">
              🤖 Clasificar con IA
            </Link>
            <Link href="/rutas" className="btn-cta-outline">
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
    </div>
  );
}