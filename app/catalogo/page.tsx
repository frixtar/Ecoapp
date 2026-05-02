"use client";
import { useState } from "react";
import { Leaf, Trash2, AlertTriangle, Recycle, Search, X, Info, CheckCircle2, Lightbulb, Hospital, Hammer, Syringe, Radiation, Tractor, Cigarette, Battery, BatteryWarning, Footprints, BottleWine, Circle, Cylinder } from "lucide-react";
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
    icono: <Leaf className="text-white" color="green" size={50} />,
    imagen: "/imagen/fruta.jpeg"
  },
  {
    id: "pyc",
    titulo: "Papel y Cartón",
    color: "bg-blue-500",
    textoClass: "text-blue-700",
    descripcion: "Materiales de celulosa limpios y secos.",
    detalles: " Incluye papel, cartón, periódicos, revistas y cajas limpias. Es importante que estén secos y sin restos de comida para que puedan ser reciclados eficientemente en las plantas de Oaxaca.",
    ejemplos: ["Cajas", "Periódico", "Revistas", "Sobres", "Libros"],
    consejos: [
      "Aplasta las cajas para ahorrar espacio.",
      "Evita incluir papel con restos de comida o grasa (ej. cajas de pizza).",
      "Si el papel está muy sucio, es mejor desecharlo en orgánicos."
    ],
    icono: <Recycle className="text-white" color="green" size={50} />,
    imagen: "/imagen/latas.jpeg" 
  },
  {
    id: "pet",
    titulo: "Plástico PET",
    color: "bg-sky-500",
    textoClass: "text-gray-700",
    descripcion: "Envases plásticos reciclables comunes.",
    detalles: "Son materiales que por su uso o composición ya no pueden entrar a un proceso de reciclaje en las plantas actuales.",
    ejemplos: ["Botellas de agua", "Envases de refresco", "Bolsas plásticas", "Empaques de comida rápida"],
    consejos: [
      "Enjuaga los envases para eliminar residuos de comida o bebida.",
      "Retira tapas y etiquetas si es posible, ya que a menudo son de materiales diferentes.",
      "No incluyas plásticos que no sean PET, como juguetes o utensilios."
    ],
    icono: <Recycle className="text-white" color="green" size={50} />,
    imagen: "/imagen/servilleta.jpeg"
  },
  {
    id: "vid",
    titulo: "Vidrio",
    color: "bg-emerald-500",
    textoClass: "text-purple-700",
    descripcion: "Botellas y frascos de vidrio de cualquier color.",
    detalles: "El vidrio es un material 100% reciclable que puede ser reutilizado infinitamente sin perder calidad. En Oaxaca, es importante separar el vidrio por colores (transparente, verde, ámbar) para facilitar su reciclaje en las plantas de tratamiento.",
    ejemplos: ["Botellas", "Tarros"],
    consejos: [
      "Nunca tires vidrio al drenaje o a la basura común.",
      "Lava los envases de vidrio antes de desecharlos.",
      "Si el vidrio está roto, envuélvelo en papel antes de desecharlo para evitar accidentes."
    ],
    icono: <BottleWine className="text-white" color="yellow" size={50} />,
    imagen: "/imagen/pilas.jpeg"
  },
  {
    id: "met",
    titulo: "Metales",
    color: "bg-orange-500",
    textoClass: "text-purple-700",
    descripcion: "Latas y objetos metálicos reciclables.",
    detalles: "Latas y objetos metálicos reciclables. En Oaxaca, el aluminio es el metal más comúnmente reciclado, seguido por el acero. Es importante que las latas estén limpias y secas para evitar problemas en las plantas de reciclaje.",
    ejemplos: ["Aluminio", "Hojalata", "Latas de comida", "Latas de bebida"],
    consejos: [
      "Aplasta las latas para ahorrar espacio.",
      "Enjuaga las latas para eliminar residuos de comida o bebida.",
      "No incluyas objetos metálicos que no sean reciclables, como utensilios o juguetes."
    ],
    icono: <Cylinder className="text-white" color="yellow" size={50} />,
    imagen: "/imagen/pilas.jpeg"
  },
  {
    id: "tex",
    titulo: "Textiles",
    color: "bg-yellow-600",
    textoClass: "text-purple-700",
    descripcion: "Ropa y retazos de tela en desuso.",
    detalles: "Los textiles son materiales que pueden ser reciclados o reutilizados. En Oaxaca, se pueden depositar en puntos de recolección específicos para su tratamiento adecuado.",
    ejemplos: ["Ropa vieja", "Telas", "Zapatos", "Bolsas de tela"],
    consejos: [
      "Dona ropa en buen estado a organizaciones locales.",
      "Si la ropa está muy dañada, considera usarla como trapos de limpieza en lugar de desecharla.",
      "No incluyas ropa con manchas de aceite o productos químicos."
    ],
    icono: <Footprints className="text-white" color="yellow" size={50} />,
    imagen: "/imagen/pilas.jpeg"
  },
  {
    id: "pel",
    titulo: "Peligrosos",
    color: "bg-red-600",
    textoClass: "text-purple-700",
    descripcion: "Residuos que pueden ser dañinos para la salud o el medio ambiente.",
    detalles: "Los residuos peligrosos incluyen productos químicos, baterías, y otros materiales que pueden causar daño si no se manejan correctamente. En Oaxaca, se deben depositar en puntos de recolección específicos para su tratamiento adecuado.",
    ejemplos: ["Químicos", "Aceite"],
    consejos: [
      "Nunca mezcles residuos peligrosos con otros tipos de basura.",
      "Lleva los residuos peligrosos a los puntos de recolección autorizados en tu comunidad.",
      "Si tienes dudas sobre cómo desechar un residuo peligroso, consulta con las autoridades locales o con Ecooap."
    ],
    icono: <Radiation className="text-white" color="red" size={50} />,
    imagen: "/imagen/pilas.jpeg"
  },
  {
    id: "ele",
    titulo: "Electrónicos",
    color: "bg-blue-600",
    textoClass: "text-purple-700",
    descripcion: "Dispositivos electrónicos viejos o dañados.",
    detalles: "Los dispositivos electrónicos contienen materiales que pueden ser dañinos para la salud o el medio ambiente si no se manejan correctamente. En Oaxaca, se deben depositar en puntos de recolección específicos para su tratamiento adecuado.",
    ejemplos: ["Cables", "Mouse", "Pilas", "Teléfonos", "Computadoras", "Televisores", "Electrodomésticos", "Baterías"],
    consejos: [
      "Nunca deseches dispositivos electrónicos en la basura común.",
      "Lleva los dispositivos electrónicos a los puntos de recolección autorizados en tu comunidad.",
      "Si el dispositivo electrónico aún funciona, considera donarlo o venderlo en lugar de desecharlo.",
      "Si tienes dudas sobre cómo desechar un dispositivo electrónico, consulta con las autoridades locales o con Ecooap."
    ],
    icono: <BatteryWarning className="text-white" color="red" size={50} />,
    imagen: "/imagen/pilas.jpeg"
  },
  {
    id: "hos",
    titulo: "Hospitalario",
    color: "bg-rose-700",
    textoClass: "text-purple-700",
    descripcion: "Residuos biológico-infecciosos peligrosos.",
    detalles: "Los residuos hospitalarios incluyen materiales como guantes, gasas, jeringas y otros objetos que han estado en contacto con fluidos corporales o sustancias infecciosas. En Oaxaca, estos residuos deben ser manejados con extremo cuidado y depositados en contenedores especiales para su tratamiento adecuado.",
    ejemplos: ["Gazas", "Guantes", "Jeringas", "Material de curación"],
    consejos: [
      "Nunca manipules residuos hospitalarios sin protección adecuada.",
      "Deposita los residuos hospitalarios en contenedores especiales para su tratamiento adecuado.",
      "Si tienes dudas sobre cómo desechar residuos hospitalarios, consulta con las autoridades locales o con Ecooap."
    ],
    icono: <Syringe className="text-white" size={50} />,
    imagen: "/imagen/pilas.jpeg"
  },
  {
    id: "con",
    titulo: "Construcción",
    color: "bg-yellow-600",
    textoClass: "text-purple-700",
    descripcion: "Materiales de construcción y demolición.",
    detalles: "Los materiales de construcción incluyen ladrillos, concreto, madera y otros que pueden ser reciclados o reutilizados. En Oaxaca, se pueden depositar en puntos de recolección específicos para su tratamiento adecuado.",
    ejemplos: ["Ladrillos", "Concreto", "Madera"],
    consejos: [
      "Si tienes materiales de construcción en buen estado, considera donarlos a organizaciones locales o a personas que puedan reutilizarlos.",
      "Si los materiales de construcción están muy dañados, considera usarlos como relleno en lugar de desecharlos.",
      "No incluyas materiales de construcción que contengan asbestos o productos químicos peligrosos."
    ],
    icono: <Hammer className="text-white" color="brown" size={50} />,
    imagen: "/imagen/pilas.jpeg"
  },
  {
    id: "agr",
    titulo: "Agricultura",
    color: "bg-green-600",
    textoClass: "text-purple-700",
    descripcion: "Residuos orgánicos y productos químicos agrícolas.",
    detalles: "Los residuos agrícolas incluyen restos de cultivos, pesticidas y fertilizantes. En Oaxaca, se pueden depositar en puntos de recolección específicos para su tratamiento adecuado.",
    ejemplos: ["Envases químicos", "Plásticos", "Restos de cultivos"],
    consejos: [
      "Nunca deseches productos químicos agrícolas en la basura común.",
      "Lleva los residuos agrícolas a los puntos de recolección autorizados en tu comunidad.",
      "Si tienes dudas sobre cómo desechar residuos agrícolas, consulta con las autoridades locales o con Ecooap."
    ],
    icono: <Tractor className="text-white" color="black" size={50} />,
    imagen: "/imagen/pilas.jpeg"
  },
  {
    id: "nre",
    titulo: "No Reciclable",
    color: "bg-gray-600",
    textoClass: "text-purple-700",
    descripcion: "Residuos que no pueden ser valorizados.",
    detalles: "Los residuos no reciclables son aquellos que no pueden ser procesados o reutilizados de manera segura. En Oaxaca, se pueden depositar en puntos de recolección específicos para su tratamiento adecuado.",
    ejemplos: ["Pañales", "Papel sucio", "Colillas de cigarro", "Excremento de mascotas", "Juguetes rotos", "Utensilios de plástico desechables","bolsa de plastico sucia"],
    consejos: [
      "Nunca mezcles residuos no reciclables con otros tipos de basura.",
      "Lleva los residuos no reciclables a los puntos de recolección autorizados en tu comunidad.",
      "Si tienes dudas sobre cómo desechar un residuo no reciclable, consulta con las autoridades locales o con Ecooap."
    ],
    icono: <Cigarette className="text-white" color="gray" size={50} />,
    imagen: "/imagen/pilas.jpeg"
  },
  {
    id: "com",
    titulo: "Compostable",
    color: "bg-green-600",
    textoClass: "text-purple-700",
    descripcion: "Residuos que pueden ser compostados.",
    detalles: "Los residuos compostables son aquellos que pueden ser procesados para crear abono. En Oaxaca, se pueden depositar en puntos de recolección específicos para su tratamiento adecuado.",
    ejemplos: ["Restos de comida", "Hojarasca", "Papel de periódico", "Servilletas de papel"],

    consejos: [
      "Si tienes espacio, inicia una pequeña composta para tus plantas.",
      "No incluyas residuos que contengan productos químicos o que no sean biodegradables.",
      "Asegúrate de mantener el compost en un lugar seco y bien ventilado.",
      "Si tienes dudas sobre cómo desechar un residuo compostable, consulta con las autoridades locales o con Ecooap."
    ],
    icono: <Recycle className="text-white" color="green" size={50} />,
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