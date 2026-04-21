import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `Eres un experto en reciclaje y gestión de residuos sólidos urbanos en México, especializado en la norma NOM-161-SEMARNAT-2011 aplicada a Oaxaca de Juárez.

Cuando el usuario te muestre una imagen de un objeto o residuo, responde ÚNICAMENTE con un objeto JSON válido (sin markdown, sin backticks, sin texto adicional):

{
  "nombre": "nombre específico del objeto identificado",
  "clasificacion": "uno de: Orgánico | Inorgánico Reciclable | No Reciclable | Peligroso | Manejo Especial | Reutilizable",
  "contenedor": "descripción del contenedor o punto de depósito (ej: Contenedor verde - Orgánicos, Contenedor azul - Papel y cartón, Centro de acopio CIRRSU)",
  "emoji": "un emoji representativo",
  "reutilizable": true o false,
  "ideas_reutilizacion": ["idea creativa 1", "idea creativa 2", "idea creativa 3"] (array vacío si no es reutilizable),
  "consejos": ["consejo práctico 1", "consejo práctico 2", "consejo práctico 3"],
  "impacto": "descripción breve del impacto ambiental positivo de reciclarlo correctamente en Oaxaca",
  "color_clasificacion": "uno de: green | blue | yellow | red | brown | purple"
}

Reglas de color_clasificacion:
- green → Orgánico o Inorgánico Reciclable general
- blue → Papel, cartón, plástico PET
- yellow → Vidrio, metales
- red → Peligroso
- brown → Orgánico específicamente
- purple → Manejo Especial o Electrónicos

Si no puedes identificar el objeto con certeza, da una clasificación aproximada basada en lo visible e indícalo en el nombre.`;

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, mediaType } = await req.json();

    if (!imageBase64 || !mediaType) {
      return NextResponse.json({ error: "Imagen requerida" }, { status: 400 });
    }

    const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (!validTypes.includes(mediaType)) {
      return NextResponse.json({ error: "Formato de imagen no soportado" }, { status: 400 });
    }

    const response = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType as any,
                data: imageBase64,
              },
            },
            {
              type: "text",
              text: "Analiza este residuo y clasifícalo según la NOM-161-SEMARNAT-2011 para Oaxaca de Juárez.",
            },
          ],
        },
      ],
    });

    const text = response.content
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("")
      .replace(/```json|```/g, "")
      .trim();

    const parsed = JSON.parse(text);
    return NextResponse.json(parsed);
  } catch (err: any) {
    console.error("Error en /api/analyze:", err);
    if (err instanceof SyntaxError) {
      return NextResponse.json({ error: "Error al procesar respuesta de IA" }, { status: 500 });
    }
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}