"use client";
import { Leaf, Trash2, AlertTriangle, Recycle } from "lucide-react";
import "../estilos/catalogo.css";

const CLASIFICACIONES = [
  {
    titulo: "Orgánicos",
    color: "bg-green-600",
    textoClass: "text-green-700",
    descripcion: "Restos de comida y materiales biodegradables.",
    ejemplos: ["Frutas", "Verduras", "Café", "Pasto, Carne"],
    icono: <Leaf className="text-white" size={20} />,
    imagen: "/imagen/fruta.jpeg "
  },
  {
    titulo: "Inorgánicos Reciclables",
    color: "bg-blue-500",
    textoClass: "text-blue-700",
    descripcion: "Papel, cartón, vidrio y plásticos limpios.",
    ejemplos: ["PET", "Latas", "Cajas", "Vidrio"],
    icono: <Recycle className="text-white" size={20} />,
    imagen: "/imagen/latas.jpeg"
  },
  {
    titulo: "Inorgánicos No Reciclables",
    color: "bg-gray-500",
    textoClass: "text-gray-700",
    descripcion: "Residuos difíciles de aprovechar o contaminados.",
    ejemplos: ["Servilletas", "Papel Sanitario", "Colillas"],
    icono: <Trash2 className="text-white" size={20} />,
    imagen: "/imagen/servilleta.jpeg"
  },
  {
    titulo: "Manejo Especial",
    color: "bg-purple-600",
    textoClass: "text-purple-700",
    descripcion: "Electrónicos y residuos de gran volumen.",
    ejemplos: ["Pilas", "Celulares", "Muebles", "Llantas"],
    icono: <AlertTriangle className="text-white" size={20} />,
    imagen: "/imagen/pilas.jpeg"
  }
];

export default function CatalogoPage() {
  return (
    <div className="catalogo-container">
      <header className="catalogo-header">
        <h1 className="catalogo-title">Guía de Clasificación</h1>
        <p className="catalogo-subtitle">Ecooap • Oaxaca de Juárez</p>
      </header>

      <div className="catalogo-grid">
        {CLASIFICACIONES.map((cat, i) => (
          <div key={i} className="cat-card-custom">
            {/* Contenedor de Imagen Cuadrada */}
            <div className="cat-image-wrapper">
              <img src={cat.imagen} alt={cat.titulo} />
              <div className={`cat-icon-badge ${cat.color}`}>
                {cat.icono}
              </div>
            </div>

            {/* Contenido */}
            <div className="cat-content">
              <h2 className={`cat-item-title ${cat.textoClass}`}>{cat.titulo}</h2>
              <p className="cat-item-desc">{cat.descripcion}</p>
              
              <div className="cat-tags-container">
                {cat.ejemplos.map((ej, j) => (
                  <span key={j} className="cat-tag-pill">
                    {ej}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}