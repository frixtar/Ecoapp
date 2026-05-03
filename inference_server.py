from ultralytics import YOLO
from flask import Flask, request, jsonify
from flask_cors import CORS
import base64, tempfile, os

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}}) 

print("🤖 Cargando modelo YOLO...")
try:
    model = YOLO("best.pt") 
    print(f"✅ Modelo cargado — Clases: {model.names}")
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

        if "," in image_b64:
            image_b64 = image_b64.split(",")[1]

        img_bytes = base64.b64decode(image_b64)
        
        with tempfile.NamedTemporaryFile(suffix=".jpg", delete=False) as f:
            f.write(img_bytes)
            tmp_path = f.name

        results = model.predict(tmp_path, verbose=False, imgsz=224)
        probs = results[0].probs

        # ── Lógica Multi-Clase ──────────────────────────────────────────
        detecciones_multiples = []
        
        # Iteramos sobre las probabilidades de todas las clases
        for i, conf in enumerate(probs.data.tolist()):
            # Bajamos el umbral a 15% (0.15) para captar objetos secundarios
            if conf > 0.50: 
                detecciones_multiples.append({
                    "clase": results[0].names[i],
                    "confianza": float(conf)
                })

        # Ordenar por confianza (de mayor a menor)
        detecciones_multiples = sorted(detecciones_multiples, key=lambda x: x['confianza'], reverse=True)

        os.unlink(tmp_path)

        if not detecciones_multiples:
            return jsonify({"clase": "12_no_reciclable", "confianza": 0, "multiples": []})

        print(f"🎯 Detecciones: {[d['clase'] for d in detecciones_multiples]}")

        return jsonify({
            "clase": detecciones_multiples[0]["clase"], # La más probable
            "confianza": detecciones_multiples[0]["confianza"],
            "multiples": detecciones_multiples # Lista completa para Next.js
        })

    except Exception as e:
        print(f"❌ Error: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5001, debug=False)