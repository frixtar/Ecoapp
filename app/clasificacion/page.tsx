import EcoScanIA from "@/components/EcoScanIA";
import "../estilos/clasificacion.css";

const CATALOGO = [
  { id: "01", nombre: "Orgánico",           emoji: "🍎", color: "#78350f", bg: "#fef3c7", border: "#fcd34d", contenedor: "Contenedor café",      tags: ["Restos de comida", "Cáscaras", "Jardinería"] },
  { id: "02", nombre: "Papel y Cartón",     emoji: "📦", color: "#1e3a5f", bg: "#eff6ff", border: "#bfdbfe", contenedor: "Contenedor azul",      tags: ["Periódicos", "Cajas", "Revistas"] },
  { id: "03", nombre: "Plástico PET",       emoji: "🍶", color: "#0c4a6e", bg: "#e0f2fe", border: "#7dd3fc", contenedor: "Contenedor azul",      tags: ["Botellas agua", "Refrescos", "Shampoo"] },
  { id: "04", nombre: "Vidrio",             emoji: "🫙", color: "#14532d", bg: "#f0fdf4", border: "#86efac", contenedor: "Contenedor verde",     tags: ["Frascos", "Botellas", "Tarros"] },
  { id: "05", nombre: "Metales",            emoji: "🥫", color: "#78350f", bg: "#fffbeb", border: "#fde68a", contenedor: "Contenedor amarillo",  tags: ["Latas aluminio", "Aerosoles", "Tapas"] },
  { id: "06", nombre: "Textiles",           emoji: "👕", color: "#7c2d12", bg: "#fff7ed", border: "#fed7aa", contenedor: "Punto ECOOAP",         tags: ["Ropa", "Calzado", "Retazos"] },
  { id: "07", nombre: "Peligrosos",         emoji: "⚠️", color: "#7f1d1d", bg: "#fef2f2", border: "#fecaca", contenedor: "CIRRSU Oaxaca",        tags: ["Pilas", "Medicamentos", "Aceite"] },
  { id: "08", nombre: "Electrónicos",       emoji: "💻", color: "#3b0764", bg: "#faf5ff", border: "#d8b4fe", contenedor: "Tecno-Reciclaje",      tags: ["Celulares", "Cables", "Laptops"] },
  { id: "09", nombre: "Hospitalarios",      emoji: "💉", color: "#500724", bg: "#fff1f2", border: "#fecdd3", contenedor: "Contenedor rojo",      tags: ["Gasas", "Jeringas", "Guantes"] },
  { id: "10", nombre: "Construcción",       emoji: "🧱", color: "#292524", bg: "#fafaf9", border: "#d6d3d1", contenedor: "Escombrera",           tags: ["Ladrillos", "Cemento", "Madera"] },
  { id: "11", nombre: "Agrícola",           emoji: "🚜", color: "#1a2e05", bg: "#f7fee7", border: "#bef264", contenedor: "Acopio especial",      tags: ["Envases químicos", "Restos cosecha"] },
  { id: "12", nombre: "No Reciclable",      emoji: "🗑️", color: "#1c1917", bg: "#f5f5f4", border: "#d6d3d1", contenedor: "Contenedor negro",    tags: ["Pañales", "Chicles", "Papel sucio"] },
  { id: "13", nombre: "Compostable",        emoji: "🌿", color: "#052e16", bg: "#f0fdf4", border: "#86efac", contenedor: "Composta / Punto Verde", tags: ["Bioplásticos", "Hojas", "Café"] },
];

const ACOPIOS = [
  { nombre: "CIRRSU",            desc: "Centro Integral de Reciclaje y RSU",    dir: "Carretera a San Felipe del Agua", tipo: "♻️ Reciclables",          color: "#16a34a" },
  { nombre: "Punto Limpio Centro", desc: "Electrónicos, pilas y peligrosos",    dir: "Macedonio Alcalá, Centro Histórico", tipo: "🖥️ Electrónicos",     color: "#7c3aed" },
  { nombre: "Módulo Reforma",    desc: "Recolección separada de orgánicos",      dir: "Blvd. Presidente Juárez, Reforma", tipo: "🍂 Orgánicos",            color: "#d97706" },
];

const REGLAS = [
  { icon: "🚿", tip: "Limpia y seca",    desc: "Enjuaga envases de vidrio, plástico y metal antes de reciclar." },
  { icon: "✂️", tip: "Aplasta y dobla",  desc: "Comprime botellas PET y dobla cajas para ahorrar espacio." },
  { icon: "🔩", tip: "Separa materiales", desc: "Las tapas son plástico diferente. Sepáralas de las botellas." },
  { icon: "🛢️", tip: "Aceite de cocina", desc: "Nunca al drenaje. Llévalo al CIRRSU o puntos especiales." },
];

export default function ClasificacionPage() {
  return (
    <div className="clasi-root">

      {/* ── Hero ── */}
      <section className="clasi-hero">
        <div className="clasi-hero-inner">
          <div className="clasi-badge">
            <span className="clasi-badge-dot" />
            NOM-161-SEMARNAT-2011
          </div>
          <h1>Clasifica tus residuos<br /><em>correctamente</em> en Oaxaca</h1>
          <p>
            Usa nuestra IA híbrida YOLOv8 + Claude para identificar cualquier objeto
            y descubrir cómo disponerlo correctamente según la normativa oficial.
          </p>
        </div>
      </section>

      <main className="clasi-main">

        <div className="clasi-card scanner-card">
          <div className="clasi-card-header">
            <div className="clasi-card-icon">📷</div>
            <div>
              <p className="clasi-card-title">Escáner de Residuos IA</p>
              <p className="clasi-card-sub">Detección híbrida YOLOv8 + Claude Vision · NOM-161</p>
            </div>
          </div>
          <div className="clasi-card-body">
            <EcoScanIA />
          </div>
        </div>

        {/* Sidebar — columna derecha */}
        <div className="clasi-sidebar">

          {/* Puntos de acopio */}
          <div className="clasi-card">
            <div className="clasi-card-header">
              <div className="clasi-card-icon">📍</div>
              <div>
                <p className="clasi-card-title">Centros de Acopio</p>
                <p className="clasi-card-sub">Puntos oficiales en Oaxaca de Juárez</p>
              </div>
            </div>
            <div className="clasi-card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {ACOPIOS.map((a, i) => (
                <div key={i} className="acopio-item">
                  <div className="acopio-top">
                    <span className="acopio-nombre">{a.nombre}</span>
                    <span className="acopio-tipo" style={{ color: a.color, background: `${a.color}15` }}>
                      {a.tipo}
                    </span>
                  </div>
                  <p className="acopio-desc">{a.desc}</p>
                  <p className="acopio-dir">📍 {a.dir}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Reglas de oro */}
          <div className="clasi-card">
            <div className="clasi-card-header">
              <div className="clasi-card-icon">💡</div>
              <div>
                <p className="clasi-card-title">Reglas de Oro</p>
                <p className="clasi-card-sub">Antes de depositar tu residuo</p>
              </div>
            </div>
            <div className="clasi-card-body">
              {REGLAS.map((r, i) => (
                <div key={i} className="regla-item">
                  <div className="regla-icon">{r.icon}</div>
                  <div>
                    <p className="regla-tip">{r.tip}</p>
                    <p className="regla-desc">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* ── Catálogo completo ── */}
      <section className="clasi-catalogo">
        <div className="catalogo-header">
          <div>
            <h2>Catálogo Completo</h2>
            <p>Basado en NOM-161-SEMARNAT-2011 · Oaxaca de Juárez</p>
          </div>
          <div>
            <span className="catalogo-count">{CATALOGO.length}</span>
            <span className="catalogo-count-label">categorías</span>
          </div>
        </div>

        <div className="catalogo-grid">
          {CATALOGO.map((cat) => (
            <div
              key={cat.id}
              className="cat-card"
              data-id={cat.id}
              style={{ background: cat.bg, borderColor: cat.border, color: cat.color }}
            >
              <div className="cat-emoji-box" style={{ background: `${cat.color}12` }}>
                {cat.emoji}
              </div>
              <p className="cat-id-badge">CLASE {cat.id}</p>
              <p className="cat-nombre">{cat.nombre}</p>
              <p className="cat-contenedor">🗑️ {cat.contenedor}</p>
              <div className="cat-tags">
                {cat.tags.map((tag) => (
                  <span key={tag} className="cat-tag" style={{ color: cat.color }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}