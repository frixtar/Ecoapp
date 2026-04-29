from ultralytics import YOLO
from flask import Flask, request, jsonify
from flask_cors import CORS
import base64, tempfile, os

app = Flask(__name__)
CORS(app)  # Permite peticiones desde Next.js

# Cargar modelo al iniciar el servidor
print("🤖 Cargando modelo YOLO...")
model = YOLO("best.pt")
print(f"✅ Modelo cargado — Clases: {list(model.names.values())}")

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "clases": list(model.names.values())})

@app.route("/inferir", methods=["POST"])
def inferir():
    try:
        data = request.json
        image_b64 = data.get("imageBase64")

        if not image_b64:
            return jsonify({"error": "imageBase64 requerido"}), 400

        # Decodificar y guardar imagen temporal
        img_bytes = base64.b64decode(image_b64)
        with tempfile.NamedTemporaryFile(suffix=".jpg", delete=False) as f:
            f.write(img_bytes)
            tmp_path = f.name

        # Inferencia
        results = model.predict(tmp_path, verbose=False, imgsz=224)
        probs   = results[0].probs

        clase     = results[0].names[probs.top1]
        confianza = float(probs.top1conf)

        # Top 3 predicciones
        top3 = []
        for i in range(min(3, len(probs.top5))):
            idx = probs.top5[i]
            top3.append({
                "clase": results[0].names[idx],
                "confianza": float(probs.top5conf[i])
            })

        os.unlink(tmp_path)

        print(f"✅ Predicción: {clase} ({confianza:.2%})")

        return jsonify({
            "clase": clase,
            "confianza": confianza,
            "top3": top3,
        })

    except Exception as e:
        print(f"❌ Error: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    print("🚀 Servidor de inferencia corriendo en http://localhost:5001")
    print("   Endpoints:")
    print("   GET  /health  → verificar que carga")
    print("   POST /inferir → clasificar imagen")
    app.run(port=5001, debug=False)