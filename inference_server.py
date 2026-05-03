from ultralytics import YOLO
from flask import Flask, request, jsonify
from flask_cors import CORS
import base64, tempfile, os

app = Flask(__name__)
# Permitir específicamente el origen de tu app Next.js (usualmente localhost:3000)
CORS(app, resources={r"/*": {"origins": "*"}}) 

# ── CARGAR MODELO ─────────────────────────────────────────────────────────────
print("🤖 Cargando modelo YOLO...")
try:
    # Asegúrate de que el archivo best.pt esté en la misma carpeta que este script
    model = YOLO("best.pt") 
    print(f"✅ Modelo cargado — Clases detectadas: {model.names}")
except Exception as e:
    print(f"❌ Error al cargar best.pt: {e}")

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "clases": model.names})

@app.route("/inferir", methods=["POST"])
def inferir():
    try:
        data = request.json
        image_b64 = data.get("imageBase64")

        if not image_b64:
            return jsonify({"error": "imageBase64 requerido"}), 400

        # 🛠️ TRUCO: Limpiar el prefijo si viene de un <canvas> o <video> de Next.js
        if "," in image_b64:
            image_b64 = image_b64.split(",")[1]

        # Decodificar
        img_bytes = base64.b64decode(image_b64)
        
        with tempfile.NamedTemporaryFile(suffix=".jpg", delete=False) as f:
            f.write(img_bytes)
            tmp_path = f.name

        # Inferencia (imgsz debe ser el mismo que usaste en el entrenamiento)
        results = model.predict(tmp_path, verbose=False, imgsz=224)
        probs = results[0].probs

        # Obtener el nombre de la clase
        clase_detectada = results[0].names[probs.top1]
        confianza = float(probs.top1conf)

        os.unlink(tmp_path)

        print(f"🎯 Detectado: {clase_detectada} ({confianza:.2%})")

        return jsonify({
            "clase": clase_detectada, # Debe coincidir con las llaves de CLASES_INFO en Next.js
            "confianza": confianza
        })

    except Exception as e:
        print(f"❌ Error en inferencia: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    # Importante: host='0.0.0.0' permite conexiones externas si es necesario
    app.run(host='0.0.0.0', port=5001, debug=False)