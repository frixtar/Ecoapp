"use client";
import { useState, useRef, useCallback } from "react";

const CATEGORIAS_NOM = [
  { id: "organico", emoji: "🍂", titulo: "Orgánico", desc: "Restos de comida, cáscaras, jardín", color: "#92400e", bg: "#fef3c7", border: "#fcd34d" },
  { id: "reciclable", emoji: "♻️", titulo: "Inorgánico Reciclable", desc: "Papel, cartón, PET, vidrio, metales", color: "#1d4ed8", bg: "#eff6ff", border: "#93c5fd" },
  { id: "peligroso", emoji: "☣️", titulo: "Peligrosos", desc: "Pilas, medicamentos, químicos", color: "#dc2626", bg: "#fef2f2", border: "#fca5a5" },
  { id: "especial", emoji: "🖥️", titulo: "Manejo Especial", desc: "Electrónicos, llantas, muebles", color: "#7c3aed", bg: "#f5f3ff", border: "#c4b5fd" },
];

const colorMap: Record<string, { bg: string; border: string; text: string }> = {
  green:  { bg: "#f0fdf4", border: "#22c55e", text: "#16a34a" },
  blue:   { bg: "#eff6ff", border: "#3b82f6", text: "#1d4ed8" },
  yellow: { bg: "#fefce8", border: "#eab308", text: "#ca8a04" },
  red:    { bg: "#fef2f2", border: "#ef4444", text: "#dc2626" },
  brown:  { bg: "#fef3c7", border: "#b45309", text: "#92400e" },
  purple: { bg: "#f5f3ff", border: "#7c3aed", text: "#6d28d9" },
};

export default function EcoScanIA() {
  const [image, setImage] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<string>("image/jpeg");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback((file: File) => {
    if (!file || !file.type.startsWith("image/")) {
      setError("Por favor sube una imagen válida (JPG, PNG, WEBP).");
      return;
    }
    setError(null);
    setResult(null);
    setMediaType(file.type);
    setImage(URL.createObjectURL(file));
    const reader = new FileReader();
    reader.onload = (e) => {
      const b64 = (e.target?.result as string).split(",")[1];
      setImageBase64(b64);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    processFile(e.dataTransfer.files[0]);
  }, [processFile]);

  const analyzeImage = async () => {
    if (!imageBase64) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, mediaType }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error del servidor");
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Error al analizar. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setImageBase64(null);
    setResult(null);
    setError(null);
  };

  const colors = result ? colorMap[result.color_clasificacion] || colorMap.green : null;

  return (
    <>
      <style>{`
        @keyframes scanLine { 0%{top:0%} 50%{top:88%} 100%{top:0%} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin { to{transform:rotate(360deg)} }
        @keyframes pulse2 { 0%,100%{opacity:1} 50%{opacity:0.5} }

        .scan-drop { border:2px dashed #d1fae5; border-radius:20px; padding:48px 24px; text-align:center; cursor:pointer; transition:all 0.3s; background:#f0fdf4; }
        .scan-drop:hover, .scan-drop.over { border-color:#22c55e; background:#dcfce7; }
        .scan-btn-primary { background:linear-gradient(135deg,#16a34a,#22c55e); border:none; color:white; font-family:'Plus Jakarta Sans',sans-serif; font-weight:700; font-size:15px; padding:13px 28px; border-radius:50px; cursor:pointer; transition:all 0.25s; box-shadow:0 4px 16px rgba(34,197,94,0.35); }
        .scan-btn-primary:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 24px rgba(34,197,94,0.45); }
        .scan-btn-primary:disabled { opacity:0.5; cursor:not-allowed; }
        .scan-btn-secondary { background:white; border:1.5px solid #e5e7eb; color:#6b7280; font-family:'Plus Jakarta Sans',sans-serif; font-weight:600; font-size:14px; padding:10px 20px; border-radius:50px; cursor:pointer; transition:all 0.2s; }
        .scan-btn-secondary:hover { border-color:#22c55e; color:#16a34a; }
        .result-card { background:white; border-radius:20px; border:1.5px solid #e5e7eb; padding:20px; animation:fadeUp 0.4s ease forwards; }
        .spinner { width:22px; height:22px; border:3px solid rgba(255,255,255,0.3); border-top-color:white; border-radius:50%; animation:spin 0.7s linear infinite; display:inline-block; }
        .tag-clasificacion { display:inline-flex; align-items:center; gap:6px; padding:5px 12px; border-radius:50px; font-size:12px; font-weight:700; border:1.5px solid; }
      `}</style>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Upload / Preview */}
        {!image ? (
          <div
            className={`scan-drop ${dragOver ? "over" : ""}`}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onClick={() => fileInputRef.current?.click()}
          >
            <div style={{ fontSize: 52, marginBottom: 12 }}>🔍</div>
            <p style={{ fontSize: 17, fontWeight: 700, color: "#14532d", marginBottom: 6 }}>
              Arrastra una imagen aquí
            </p>
            <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 20 }}>
              o selecciona una foto de tu residuo
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="scan-btn-secondary" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                📂 Subir imagen
              </button>
              <button className="scan-btn-secondary" onClick={(e) => { e.stopPropagation(); cameraInputRef.current?.click(); }}>
                📷 Tomar foto
              </button>
            </div>
          </div>
        ) : (
          <div style={{ borderRadius: 20, overflow: "hidden", border: "1.5px solid #e5e7eb", position: "relative" }}>
            <img src={image} alt="Residuo" style={{ width: "100%", maxHeight: 300, objectFit: "cover", display: "block" }} />
            {loading && (
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,#22c55e,transparent)", animation: "scanLine 2s ease-in-out infinite" }} />
                <div className="spinner" />
                <p style={{ color: "white", fontWeight: 600, fontSize: 14 }}>Analizando con IA...</p>
              </div>
            )}
          </div>
        )}

        <input ref={fileInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])} />
        <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" style={{ display: "none" }} onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])} />

        {/* Acciones */}
        {image && !loading && (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {!result && (
              <button className="scan-btn-primary" onClick={analyzeImage} style={{ flex: 1 }}>
                🤖 Analizar con IA
              </button>
            )}
            <button className="scan-btn-secondary" onClick={reset}>
              🔄 Nueva imagen
            </button>
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={{ background: "#fef2f2", border: "1.5px solid #fca5a5", borderRadius: 14, padding: 16, color: "#dc2626", fontSize: 14, fontWeight: 500 }}>
            ⚠️ {error}
          </div>
        )}

        {/* Resultados */}
        {result && colors && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

            {/* Clasificación principal */}
            <div className="result-card" style={{ borderColor: colors.border, background: colors.bg }}>
              <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontSize: 44 }}>{result.emoji}</span>
                <div>
                  <h3 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 800, color: "#111827" }}>{result.nombre}</h3>
                  <span className="tag-clasificacion" style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}>
                    {result.clasificacion}
                  </span>
                </div>
              </div>
              <div style={{ background: "rgba(0,0,0,0.04)", borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 22 }}>🗑️</span>
                <div>
                  <p style={{ margin: 0, fontSize: 11, color: "#6b7280", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Dónde depositarlo</p>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#111827" }}>{result.contenedor}</p>
                </div>
              </div>
            </div>

            {/* Ideas de reutilización */}
            {result.reutilizable && result.ideas_reutilizacion?.length > 0 && (
              <div className="result-card">
                <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: "#16a34a", display: "flex", alignItems: "center", gap: 6 }}>
                  ✨ Ideas para reutilizarlo
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {result.ideas_reutilizacion.map((idea: string, i: number) => (
                    <div key={i} style={{ display: "flex", gap: 10, background: "#f0fdf4", borderRadius: 10, padding: "10px 12px" }}>
                      <span style={{ fontSize: 16, flexShrink: 0 }}>{"🌱🔧🎨"[i] || "💡"}</span>
                      <p style={{ margin: 0, fontSize: 13, color: "#374151", lineHeight: 1.5 }}>{idea}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Consejos */}
            <div className="result-card">
              <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: "#374151", display: "flex", alignItems: "center", gap: 6 }}>
                💡 Consejos de reciclaje
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {result.consejos?.map((c: string, i: number) => (
                  <div key={i} style={{ display: "flex", gap: 10 }}>
                    <span style={{ color: "#22c55e", fontWeight: 800, fontSize: 13, flexShrink: 0 }}>0{i + 1}</span>
                    <p style={{ margin: 0, fontSize: 13, color: "#4b5563", lineHeight: 1.6 }}>{c}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Impacto */}
            <div className="result-card" style={{ background: "#f0fdf4", borderColor: "#bbf7d0" }}>
              <h4 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 700, color: "#15803d", display: "flex", alignItems: "center", gap: 6 }}>
                🌍 Impacto ambiental
              </h4>
              <p style={{ margin: 0, fontSize: 13, color: "#166534", lineHeight: 1.6 }}>{result.impacto}</p>
            </div>

            <button className="scan-btn-primary" onClick={reset} style={{ width: "100%", padding: 14 }}>
              ♻️ Analizar otro residuo
            </button>
          </div>
        )}
      </div>
    </>
  );
}