import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const CLASES_INFO: Record<string, {
  clasificacion: string;
  contenedor: string;
  color: string;
  emoji: string;
}> = {
  "01_organico": { 
    clasificacion: "Orgánico", 
    contenedor: "Contenedor café — Orgánicos", 
    color: "brown", 
    emoji: "🍂" },
  "02_papel_carton": { 
    clasificacion: "Inorgánico Reciclable", 
    contenedor: "Contenedor azul — Papel y Cartón", 
    color: "blue", 
    emoji: "📦" },
  "03_plastico_pet": { 
    clasificacion: "Inorgánico Reciclable", 
    contenedor: "Contenedor azul — Plástico PET", 
    color: "blue", 
    emoji: "🍶" },
  "04_vidrio": { clasificacion: "Inorgánico Reciclable", contenedor: "Contenedor verde — Vidrio", color: "green", emoji: "🫙" },
  "05_metales": { clasificacion: "Inorgánico Reciclable", contenedor: "Contenedor amarillo — Metales", color: "yellow", emoji: "🥫" },
  "06_textiles": { clasificacion: "Manejo Especial", contenedor: "Punto ECOOAP — Donación/Reciclaje", color: "orange", emoji: "👕" },
  "07_peligroso": { clasificacion: "Peligroso", contenedor: "Centro especializado — CIRRSU", color: "red", emoji: "☣️" },
  "08_electronico": { clasificacion: "Manejo Especial", contenedor: "Punto ECOOAP — Tecno-Reciclaje", color: "purple", emoji: "🖥️" },
  "09_hospitalario": { clasificacion: "Riesgo Biológico", contenedor: "Contenedor Rojo — Manejo Especial", color: "rose", emoji: "🏥" },
  "10_construccion": { clasificacion: "Manejo Especial", contenedor: "Escombrera autorizada", color: "stone", emoji: "🧱" },
  "11_agricola": { clasificacion: "Manejo Especial", contenedor: "Acopio de envases vacíos", color: "lime", emoji: "🚜" },
  "12_no_reciclable": { clasificacion: "Inorgánico No Reciclable", contenedor: "Contenedor gris/negro", color: "gray", emoji: "🗑️" },
  "13_compostable": { clasificacion: "Orgánico Compostable", contenedor: "Composta casera / Punto Verde", color: "emerald", emoji: "🌱" },
};

// ── Paso 1: Clasificar con YOLO local ─────────────────────────────────────────
async function clasificarConYOLO(imageBase64: string): Promise<{
  clase: string;
  confianza: number;
} | null> {
  try {
    const response = await fetch("http://localhost:5001/inferir", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageBase64 }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("YOLO server error:", err);
      return null;
    }

    const data = await response.json();
    console.log("🤖 YOLO resultado:", data.clase, `(${(data.confianza * 100).toFixed(1)}%)`);
    return { clase: data.clase, confianza: data.confianza };

  } catch (err) {
    console.error("❌ YOLO server no disponible:", err);
    return null;
  }
}

// ── Paso 2: Consejos con Claude ───────────────────────────────────────────────
async function obtenerConsejos(
  claseRaw: string,
  clasificacion: string,
  imageBase64: string,
  mediaType: string
): Promise<any> {
  const prompt = `El objeto en la imagen ha sido clasificado como "${clasificacion}" según la NOM-161-SEMARNAT-2011 de México.

Responde ÚNICAMENTE con JSON válido (sin markdown, sin backticks):
{
  "nombre": "nombre específico del objeto que ves",
  "reutilizable": true o false,
  "ideas_reutilizacion": ["idea 1", "idea 2", "idea 3"],
  "consejos": ["consejo 1", "consejo 2", "consejo 3"],
  "impacto": "impacto ambiental positivo de reciclarlo en Oaxaca de Juárez"
}`;

  const response = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 600,
    messages: [{
      role: "user",
      content: [
        {
          type: "image",
          source: { type: "base64", media_type: mediaType as any, data: imageBase64 },
        },
        { type: "text", text: prompt },
      ],
    }],
  });

  const text = response.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("")
    .replace(/```json|```/g, "")
    .trim();

  return JSON.parse(text);

  const rawText = response.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("");

    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("No se encontró JSON en la respuesta");

    return JSON.parse(jsonMatch[0]);
}

// ── Handler principal ─────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { imageBase64, mediaType } = await req.json();

    if (!imageBase64 || !mediaType) {
      return NextResponse.json({ error: "Imagen requerida" }, { status: 400 });
    }

    // 1. Clasificar con YOLO
    const yoloResult = await clasificarConYOLO(imageBase64);

    let claseRaw = "08_no_reciclable";
    let confianza = 0;

    if (yoloResult && yoloResult.confianza > 0.4) {
      claseRaw = yoloResult.clase;
      confianza = yoloResult.confianza;
    }

    const info = CLASES_INFO[claseRaw] || CLASES_INFO["08_no_reciclable"];

    // 2. Consejos con Claude (opcional)
    let consejos = null;
    try {
      consejos = await obtenerConsejos(claseRaw, info.clasificacion, imageBase64, mediaType);
    } catch (err) {
      console.warn("⚠️ Claude no disponible, usando respuesta base");
    }

    // Respuesta base si Claude no está disponible
    const respuestaBase = {
      nombre: claseRaw.replace(/_/g, " ").replace(/^\d+\s*/, "") || "Residuo identificado",
      reutilizable: false,
      ideas_reutilizacion: [],
      consejos: [
        "Deposita este residuo en el contenedor correcto.",
        "Asegúrate de limpiar el envase antes de reciclarlo.",
        "Consulta el catálogo NOM-161 para más información.",
      ],
      impacto: "Reciclar correctamente ayuda a reducir la contaminación en Oaxaca de Juárez.",
    };

    return NextResponse.json({
      ...(consejos ?? respuestaBase),
      clasificacion: info.clasificacion,
      contenedor: info.contenedor,
      color_clasificacion: info.color,
      emoji: info.emoji,
      confianza_modelo: Math.round(confianza * 100),
      modelo: consejos ? "YOLO + Claude" : "Solo YOLO",
    });

  } catch (err: any) {
    console.error("❌ Error:", err);
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}