"use client";
import { useRef, useState } from "react";
import { Camera, RefreshCw, Trash2 } from "lucide-react";

export default function WasteScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 1. Iniciar cámara
  const startCamera = async () => {
    setResult(null);
    setImage(null);
    const stream = await navigator.mediaDevices.getUserMedia({ 
      video: { facingMode: "environment" } // Usa la cámara trasera
    });
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  };

  // 2. Capturar foto
  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (canvas && video) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext("2d")?.drawImage(video, 0, 0);
      const base64 = canvas.toDataURL("image/jpeg");
      setImage(base64);
      analyzeWaste(base64);
      
      // Detener cámara para ahorrar batería
      const stream = video.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  // 3. Llamar a tu API de Claude
  const analyzeWaste = async (base64: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: JSON.stringify({ 
          imageBase64: base64.split(",")[1], 
          mediaType: "image/jpeg" 
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error analizando:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center p-4 gap-4">
      <h2 className="text-2xl font-bold text-green-700">Clasificador Ecooap</h2>
      
      {!image ? (
        <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-black aspect-square">
          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
          <button 
            onClick={startCamera} 
            className="absolute inset-0 m-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md"
          >
            <Camera className="text-white" size={32} />
          </button>
          <button 
            onClick={capturePhoto}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-2 rounded-full font-bold shadow-lg"
          >
            Capturar Residuo
          </button>
        </div>
      ) : (
        <div className="w-full max-w-md animate-in fade-in zoom-in">
          <img src={image} className="rounded-2xl shadow-xl border-4 border-white" />
          <button onClick={startCamera} className="mt-2 flex items-center gap-2 text-gray-500 text-sm">
            <RefreshCw size={14}/> Tomar otra foto
          </button>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />

      {/* 4. Mostrar Resultados de la IA */}
      {loading && <div className="text-green-600 animate-pulse font-medium">Analizando con IA según NOM-161...</div>}

      {result && (
        <div className={`p-6 rounded-3xl shadow-2xl w-full max-w-md border-t-8 transition-all
          ${result.color_clasificacion === 'green' ? 'border-green-500 bg-green-50' : 
            result.color_clasificacion === 'red' ? 'border-red-500 bg-red-50' : 'border-blue-500 bg-blue-50'}`}
        >
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-black text-gray-800">{result.emoji} {result.nombre}</h3>
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-white shadow-sm">
              {result.clasificacion}
            </span>
          </div>
          <p className="mt-4 text-gray-700 font-medium">📍 {result.contenedor}</p>
          <div className="mt-4 p-3 bg-white/50 rounded-xl">
            <p className="text-sm italic text-gray-600">"{result.impacto}"</p>
          </div>
        </div>
      )}
    </div>
  );
}