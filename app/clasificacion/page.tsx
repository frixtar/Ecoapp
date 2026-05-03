import EcoScanIA from "@/components/EcoScanIA";
import "../estilos/clasificacion.css";

export default function ClasificacionPage() {
  const CATALOGO_NOM = [
    { id: "01", nombre: "Orgánico", emoji: "🍎", color: "#5d4037", contenedor: "Café", ejemplos: ["Restos comida", "Cáscaras"] },
    { id: "02", nombre: "Papel y Cartón", emoji: "📦", color: "#1565c0", contenedor: "Azul", ejemplos: ["Libretas", "Cajas"] },
    { id: "03", nombre: "Plástico PET", emoji: "🍶", color: "#0288d1", contenedor: "Azul", ejemplos: ["Refrescos", "Agua"] },
    { id: "04", nombre: "Vidrio", emoji: "🍾", color: "#2e7d32", contenedor: "Verde", ejemplos: ["Frascos", "Botellas"] },
    { id: "05", nombre: "Metales", emoji: "🥫", color: "#f9a825", contenedor: "Amarillo", ejemplos: ["Latas", "Aluminio"] },
    { id: "06", nombre: "Textiles", emoji: "👕", color: "#ef6c00", contenedor: "Naranja", ejemplos: ["Ropa", "Retazos"] },
    { id: "07", nombre: "Peligrosos", emoji: "⚠️", color: "#c62828", contenedor: "CIRRSU", ejemplos: ["Pilas", "Aceites"] },
    { id: "08", nombre: "Electrónicos", emoji: "💻", color: "#4527a0", contenedor: "Punto Ecooap", ejemplos: ["Cables", "Celulares"] },
    { id: "09", nombre: "Hospitalarios", emoji: "💉", color: "#880e4f", contenedor: "Rojo", ejemplos: ["Gazas", "Agujas"] },
    { id: "10", nombre: "Construcción", emoji: "🧱", color: "#4e342e", contenedor: "Escombrera", ejemplos: ["Ladrillos"] },
    { id: "11", nombre: "Agrícola", emoji: "🚜", color: "#33691e", contenedor: "Acopio Especial", ejemplos: ["Envases químicos"] },
    { id: "12", nombre: "No Reciclable", emoji: "🗑️", color: "#37474f", contenedor: "Gris", ejemplos: ["Chicles", "Papel baño"] },
    { id: "13", nombre: "Compostable", emoji: "🌿", color: "#2e7d32", contenedor: "Composta", ejemplos: ["Bioplásticos"] },
  ];

  return (
    <div className="page-root">
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      <div className="hero-clasi">
        <div className="nom-badge">🌱 ESTÁNDAR NOM-161-SEMARNAT</div>
        <h1>Ecooap: Inteligencia<br />para un Oaxaca Limpio</h1>
        <p>Identifica tus residuos en segundos con IA y descubre cómo disponer de ellos correctamente.</p>
      </div>

      <div className="content-grid">
        <div className="section-card">
          <div className="section-header" style={{background:'#fcfcfc'}}>
            <p className="section-title">📷 Escáner de Residuos</p>
            <p className="section-sub">Detección híbrida YOLOv8 + Claude Vision.</p>
          </div>
          <div style={{ padding: '24px' }}>
            <EcoScanIA />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="section-card">
            <div className="section-header"><p className="section-title">📍 Centros en Oaxaca</p></div>
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ padding:'12px', background:'#f9fafb', borderRadius:'16px', border:'1px solid #eee' }}>
                <b style={{fontSize:14}}>CIRRSU</b>
                <p style={{margin:0, fontSize:12, color:'#666'}}>Centro Integral de Reciclaje</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="catalogo-section">
        <h2 style={{fontSize:24, fontWeight:800, color:'#14532d', marginBottom:8}}>Catálogo Reconocido</h2>
        <div className="catalogo-grid">
          {CATALOGO_NOM.map((cat) => (
            <div key={cat.id} className="cat-card">
              <div className="cat-emoji-box" style={{ background: `${cat.color}15` }}>{cat.emoji}</div>
              <p style={{ margin:0, fontSize:11, fontWeight:800, color:cat.color }}>CLASE {cat.id}</p>
              <p style={{ margin:'2px 0 8px', fontSize:16, fontWeight:800 }}>{cat.nombre}</p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>
                {cat.ejemplos.map(ex => <span key={ex} className="ejemplo-tag">{ex}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}