"use client";
import { useState } from "react";
import { Leaf, Trash2, AlertTriangle, Recycle, Search, X, Info, CheckCircle2, Lightbulb } from "lucide-react";
import "../estilos/catalogo.css";

const CLASIFICACIONES = [
  {
    id: "org",
    titulo: "Orgánicos",
    color: "bg-green-600",
    textoClass: "text-green-700",
    descripcion: "Restos de comida y materiales biodegradables.",
    detalles: "Son residuos de origen biológico que alguna vez estuvieron vivos o fueron parte de un ser vivo. En Oaxaca, representan el mayor volumen de residuos generados.",
    ejemplos: ["Frutas", "Verduras", "Café", "Pasto", "Cáscaras", "Huesos"],
    consejos: [
      "Escurre los líquidos antes de depositarlos para evitar malos olores.",
      "Si tienes espacio, inicia una pequeña composta para tus plantas.",
      "No incluyas colillas de cigarro ni excremento de mascotas aquí."
    ],
    icono: <Leaf className="text-white" size={30} />,
    imagen: "/imagen/fruta.jpeg"
  },
  {
    id: "rec",
    titulo: "Inorgánicos Reciclables",
    color: "bg-blue-500",
    textoClass: "text-blue-700",
    descripcion: "Papel, cartón, vidrio y plásticos limpios.",
    detalles: "Materiales que pueden ser transformados en nuevos productos. Para que el reciclaje sea exitoso, deben entregarse limpios y secos.",
    ejemplos: ["PET", "Latas", "Cajas", "Vidrio", "Aluminio"],
    consejos: [
      "Enjuaga los envases de lácteos o comida para quitar residuos.",
      "Aplasta las botellas y cajas para ahorrar espacio en el camión.",
      "Separa el vidrio si está roto y envuélvelo en papel periódico por seguridad."
    ],
    icono: <Recycle className="text-white" size={20} />,
    imagen: "/imagen/latas.jpeg" 
  },
  {
    id: "norec",
    titulo: "Inorgánicos No Reciclables",
    color: "bg-gray-500",
    textoClass: "text-gray-700",
    descripcion: "Residuos difíciles de aprovechar o contaminados.",
    detalles: "Son materiales que por su uso o composición ya no pueden entrar a un proceso de reciclaje en las plantas actuales.",
    ejemplos: ["Servilletas", "Papel Sanitario", "Colillas", "Pañales", "Chicles"],
    consejos: [
      "Deposita el papel higiénico en bolsas biodegradables.",
      "Las colillas de cigarro deben ir completamente apagadas.",
      "Usa recipientes reutilizables para reducir este tipo de basura."
    ],
    icono: <Trash2 className="text-white" size={20} />,
    imagen: "/imagen/servilleta.jpeg"
  },
  {
    id: "esp",
    titulo: "Manejo Especial",
    color: "bg-purple-600",
    textoClass: "text-purple-700",
    descripcion: "Electrónicos y residuos de gran volumen.",
    detalles: "Contienen componentes que pueden ser tóxicos si se liberan al medio ambiente. Requieren centros de acopio específicos en Oaxaca.",
    ejemplos: ["Pilas", "Celulares", "Muebles", "Llantas", "Monitores"],
    consejos: [
      "Nunca tires pilas al drenaje o a la basura común.",
      "Espera las jornadas de 'Reciclón' que organiza el municipio.",
      "Cubre los polos de las pilas con cinta adhesiva antes de guardarlas."
    ],
    icono: <AlertTriangle className="text-white" size={20} />,
    imagen: "/imagen/pilas.jpeg"
  }
];

export default function CatalogoPage() {
  const [busqueda, setBusqueda] = useState("");
  const [seleccionado, setSeleccionado] = useState(null);

  const categoriasFiltradas = CLASIFICACIONES.filter(cat => 
    cat.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
    cat.ejemplos.some(ej => ej.toLowerCase().includes(busqueda.toLowerCase()))
  );

  return (
    <div className="catalogo-container">
      <header className="catalogo-header">
        <h1 className="catalogo-title">Guía de Clasificación</h1>
        <p className="catalogo-subtitle">Ecooap • Oaxaca de Juárez</p>
        
        <div className="search-wrapper">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Busca un residuo..." 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="search-input"
          />
        </div>
      </header>

      <div className="catalogo-grid">
        {categoriasFiltradas.map((cat) => (
          <div key={cat.id} className="cat-card-custom" onClick={() => setSeleccionado(cat)}>
            <div className="cat-image-wrapper">
              <img src={cat.imagen} alt={cat.titulo} />
              <div className={`cat-icon-badge ${cat.color}`}>
                {cat.icono}
              </div>
            </div>
            <div className="cat-content">
              <h2 className={`cat-item-title ${cat.textoClass}`}>{cat.titulo}</h2>
              <p className="cat-item-desc">{cat.descripcion}</p>
              <span className="ver-mas">Toca para ver consejos 👆</span>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DE DETALLES */}
      {seleccionado && (
        <div className="modal-overlay" onClick={() => setSeleccionado(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSeleccionado(null)}><X /></button>
            
            <div className="modal-header">
              <div className={`modal-icon ${seleccionado.color}`}>{seleccionado.icono}</div>
              <h2 className={seleccionado.textoClass}>{seleccionado.titulo}</h2>
            </div>

            <div className="modal-body">
              <section>
                <h3><Info size={18} /> ¿Qué son?</h3>
                <p>{seleccionado.detalles}</p>
              </section>

              <section>
                <h3><CheckCircle2 size={18} /> Ejemplos comunes</h3>
                <div className="modal-tags">
                  {seleccionado.ejemplos.map(ej => <span key={ej}>{ej}</span>)}
                </div>
              </section>

              <section className="consejos-box">
                <h3><Lightbulb size={18} /> Consejos de Ecooap</h3>
                <ul>
                  {seleccionado.consejos.map((cons, i) => (
                    <li key={i}>{cons}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}