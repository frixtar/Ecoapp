"use client";
import { useState, useRef, useEffect } from "react";

export default function EcoScanIA() {
  const [loading, setLoading]       = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultado, setResultado]   = useState<any>(null);
  const [error, setError]           = useState<string | null>(null);
  const [camaraActiva, setCamaraActiva] = useState(false);

  const videoRef    = useRef<HTMLVideoElement>(null);
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef   = useRef<MediaStream | null>(null);

  useEffect(() => {
    iniciarCamara();
    return () => streamRef.current?.getTracks().forEach((t) => t.stop());
  }, []);

  const iniciarCamara = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setCamaraActiva(true);
      }
    } catch {
      setCamaraActiva(false);
    }
  };

  // ── CORRECCIÓN PRINCIPAL: extraer base64 puro del dataURL ──────────
  const procesarImagen = async (dataUrl: string) => {
    setPreviewUrl(dataUrl);
    setLoading(true);
    setResultado(null);
    setError(null);

    // "data:image/jpeg;base64,/9j/4AAQ..." → "/9j/4AAQ..."
    const base64    = dataUrl.includes(",") ? dataUrl.split(",")[1] : dataUrl;
    const mediaType = dataUrl.startsWith("data:")
      ? dataUrl.split(";")[0].replace("data:", "")
      : "image/jpeg";

    try {
      const res  = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: base64, mediaType }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error del servidor");
      setResultado(data);
    } catch (err: any) {
      setError(err.message || "Error al analizar. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const capturarFoto = () => {
    const canvas = canvasRef.current;
    const video  = videoRef.current;
    if (!canvas || !video || video.readyState !== 4) return;
    canvas.width  = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    procesarImagen(canvas.toDataURL("image/jpeg", 0.85));
  };

  const manejarArchivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => procesarImagen(reader.result as string);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const resetear = () => { setPreviewUrl(null); setResultado(null); setError(null); };

  return (
    <>
      <style>{`
        .sc { display:flex; flex-direction:column; gap:16px; font-family:'Plus Jakarta Sans',sans-serif; }
        .viewport { position:relative; border-radius:16px; overflow:hidden; background:#111; aspect-ratio:4/3; }
        .cam-video, .prev-img { width:100%; height:100%; object-fit:cover; display:block; }
        .scan-line { position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,#22c55e,transparent); animation:scanAnim 2s ease-in-out infinite; }
        @keyframes scanAnim { 0%{top:0} 50%{top:95%} 100%{top:0} }
        .btn-reset { position:absolute; top:10px; right:10px; background:rgba(0,0,0,0.65); color:white; border:none; padding:7px 14px; border-radius:50px; cursor:pointer; font-size:13px; font-family:'Plus Jakarta Sans',sans-serif; }
        .controls { display:flex; flex-direction:column; gap:10px; }
        .btn-main { width:100%; padding:14px; border:none; border-radius:14px; font-size:15px; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; font-family:'Plus Jakarta Sans',sans-serif; transition:all 0.2s; }
        .btn-scan { background:linear-gradient(135deg,#16a34a,#22c55e); color:white; box-shadow:0 4px 16px rgba(34,197,94,0.35); }
        .btn-scan:hover:not(:disabled) { transform:translateY(-2px); }
        .btn-status { background:#f3f4f6; color:#6b7280; }
        .btn-main:disabled { opacity:0.6; cursor:not-allowed; }
        .btn-sub { width:100%; padding:11px; border:1.5px solid #e5e7eb; border-radius:14px; font-size:14px; font-weight:600; cursor:pointer; background:white; color:#374151; font-family:'Plus Jakarta Sans',sans-serif; transition:all 0.2s; }
        .btn-sub:hover:not(:disabled) { border-color:#22c55e; color:#16a34a; }
        .err-box { background:#fef2f2; border:1.5px solid #fca5a5; border-radius:12px; padding:14px; color:#dc2626; font-size:14px; }
        .res-card { border-radius:16px; overflow:hidden; border:1.5px solid #e5e7eb; animation:fadeUp 0.4s ease both; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        .yolo-sec { padding:16px 18px; }
        .claude-sec { margin:0 16px 16px; background:#f0fdf4; padding:14px; border-radius:12px; }
        .badge { display:inline-block; font-size:10px; font-weight:700; padding:3px 8px; border-radius:50px; background:#e0e7ff; color:#3730a3; letter-spacing:0.5px; margin-bottom:8px; }
        .res-title { margin:4px 0 8px; font-size:20px; font-weight:800; color:#111827; }
        .spinner { display:inline-block; width:16px; height:16px; border:3px solid rgba(255,255,255,0.3); border-top-color:white; border-radius:50%; animation:spin 0.7s linear infinite; }
        @keyframes spin { to{transform:rotate(360deg)} }
        .no-cam { display:flex; align-items:center; justify-content:center; height:100%; color:#9ca3af; flex-direction:column; gap:8px; }
      `}</style>

      <div className="sc">
        {/* Visor */}
        <div className="viewport">
          {!previewUrl ? (
            <>
              {camaraActiva
                ? <video ref={videoRef} autoPlay playsInline className="cam-video" />
                : <div className="no-cam"><span style={{fontSize:40}}>📷</span><p style={{margin:0,fontSize:13}}>Cámara no disponible</p></div>
              }
              <div className="scan-line" />
            </>
          ) : (
            <>
              <img src={previewUrl} alt="Preview" className="prev-img" />
              {!loading && <button className="btn-reset" onClick={resetear}>✕ Nueva Foto</button>}
            </>
          )}
          <canvas ref={canvasRef} style={{display:"none"}} />
        </div>

        {/* Controles */}
        <div className="controls">
          {!previewUrl ? (
            <>
              {camaraActiva && (
                <button className="btn-main btn-scan" onClick={capturarFoto} disabled={loading}>
                  🔍 Escanear Residuo
                </button>
              )}
              <button className="btn-sub" onClick={() => fileInputRef.current?.click()} disabled={loading}>
                📁 Subir desde Galería
              </button>
            </>
          ) : (
            <button className="btn-main btn-status" disabled>
              {loading ? <><span className="spinner" /> Analizando...</> : resultado ? "✅ Análisis completado" : "Procesando..."}
            </button>
          )}
          <input type="file" ref={fileInputRef} onChange={manejarArchivo} accept="image/*" style={{display:"none"}} />
        </div>

        {/* Error */}
        {error && <div className="err-box">⚠️ {error}</div>}

        {/* Resultado */}
        {resultado && (
          <div className="res-card" style={{borderLeft:`5px solid ${resultado.estilo?.color || "#22c55e"}`}}>
            {/* YOLO */}
            <div className="yolo-sec">
              <span className="badge">🤖 YOLOv8s · {resultado.metadatos?.confianza_ia || "—"}</span>
              <h3 className="res-title">{resultado.estilo?.emoji} {resultado.categoria}</h3>
              <p style={{margin:0, fontSize:14, color:"#374151"}}>
                🗑️ <b>Contenedor:</b> {resultado.contenedor}
              </p>
            </div>
            {/* Claude */}
            <div className="claude-sec">
              <span className="badge" style={{background:"#dcfce7", color:"#166534"}}>✨ Claude Haiku</span>
              <p style={{margin:"8px 0 4px", fontSize:14}}><b>Objeto:</b> {resultado.detalles?.nombre_especifico}</p>
              <p style={{margin:"0 0 6px", fontSize:13, color:"#374151"}}>💡 {resultado.detalles?.limpieza}</p>
              {resultado.detalles?.es_reutilizable && resultado.detalles?.reutilizacion?.length > 0 && (
                <div style={{display:"flex", flexDirection:"column", gap:4, marginBottom:8}}>
                  <p style={{margin:0, fontSize:12, fontWeight:700, color:"#166534"}}>♻️ Ideas de reutilización:</p>
                  {resultado.detalles.reutilizacion.map((idea: string, i: number) => (
                    <div key={i} style={{display:"flex", gap:8, fontSize:13, color:"#166534"}}>
                      <span>{"🌱🔧🎨"[i]||"💡"}</span><span>{idea}</span>
                    </div>
                  ))}
                </div>
              )}
              <p style={{margin:"8px 0 0", fontSize:12, color:"#4b5563", fontStyle:"italic"}}>
                🌍 {resultado.detalles?.impacto}
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}