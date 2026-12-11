from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from tensorflow.keras.models import load_model
from io import BytesIO
import numpy as np
import cv2
import os

import matplotlib
matplotlib.use("Agg")                      # بدون پنجره‌ی گرافیکی (مناسب سرور)
from matplotlib.figure import Figure
import librosa
import librosa.display
from PIL import Image

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# ---------- مدل چهره ----------
MODEL_PATH = os.path.join(BASE_DIR, "mood_model.keras")
CLASSES = ["angry", "happy", "neutral", "sad", "surprise"]

# ---------- مدل صدا (CNN روی اسپکتروگرام) ----------
VOICE_MODEL_PATH = os.path.join(BASE_DIR, "voice_model.keras")
# در نوت‌بوک صدا کلاس fear حذف شده (نمونه‌ی کم). خروجی encoder.classes_ :
# angry, happy, neutral, sad, surprise  (ترتیب الفبایی LabelEncoder)
VOICE_CLASSES = ["angry", "happy", "neutral", "sad", "surprise"]
IMG_SIZE = 128

LABELS_FA = {
    "angry": "عصبانی",
    "happy": "خوشحال",
    "neutral": "خنثی",
    "sad": "غمگین",
    "surprise": "متعجب",
    "fear": "ترسیده"
}

app = Flask(__name__, static_folder="static", static_url_path="/static")
CORS(app)
model = None
voice_model = None
face_detector = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

class ModelConfigError(Exception):
    """وقتی فایل مدل با تنظیمات app.py هماهنگ نیست."""


def get_model():
    global model
    if model is None:
        if not os.path.exists(MODEL_PATH):
            raise FileNotFoundError(
                "فایل mood_model.keras پیدا نشد. آن را از خروجی نوت‌بوک در کنار app.py قرار دهید."
            )
        model = load_model(MODEL_PATH)
    return model

def get_voice_model():
    global voice_model
    if voice_model is None:
        if not os.path.exists(VOICE_MODEL_PATH):
            raise FileNotFoundError(
                "فایل voice_model.keras پیدا نشد. در نوت‌بوک صدا دستور model_cnn.save('voice_model.keras') را اجرا کنید و فایل را کنار app.py قرار دهید."
            )
        m = load_model(VOICE_MODEL_PATH)
        n_out = int(m.output_shape[-1])
        if n_out != len(VOICE_CLASSES):
            raise ModelConfigError(
                f"مدل صدا {n_out} خروجی دارد ولی VOICE_CLASSES در app.py شامل {len(VOICE_CLASSES)} کلاس است. "
                "ترتیب و تعداد کلاس‌ها را مطابق encoder.classes_ در نوت‌بوک اصلاح کنید."
            )
        if tuple(m.input_shape[1:]) != (IMG_SIZE, IMG_SIZE, 3):
            raise ModelConfigError(
                f"ورودی مدل صدا {m.input_shape[1:]} است ولی سرور تصویر {IMG_SIZE}x{IMG_SIZE}x3 می‌فرستد."
            )
        voice_model = m
    return voice_model

def make_results(probabilities, classes):
    results = [
        {"label": name, "label_fa": LABELS_FA[name], "probability": round(float(probabilities[i]) * 100, 2)}
        for i, name in enumerate(classes)
    ]
    results.sort(key=lambda item: item["probability"], reverse=True)
    return results

def voice_to_input(raw_bytes):
    """دقیقاً همان مراحل نوت‌بوک: ملـ‌اسپکتروگرام -> dB -> تصویر PNG -> 128x128 RGB -> نرمال‌سازی"""
    signal, sr = librosa.load(BytesIO(raw_bytes), sr=None)
    if len(signal) < 2048:
        raise ValueError("فایل صوتی خیلی کوتاه است.")
    S = librosa.feature.melspectrogram(y=signal, sr=sr)
    S_db = librosa.power_to_db(S, ref=np.max)

    fig = Figure(figsize=(3, 3))
    ax = fig.subplots()
    librosa.display.specshow(S_db, sr=sr, ax=ax)
    ax.axis("off")
    buf = BytesIO()
    fig.savefig(buf, format="png", bbox_inches="tight", pad_inches=0)
    buf.seek(0)

    img = Image.open(buf).convert("RGB").resize((IMG_SIZE, IMG_SIZE))
    arr = np.array(img) / 255.0
    return np.expand_dims(arr, axis=0).astype("float32")

@app.get("/")
def home():
    return send_from_directory("static", "index.html")

@app.get("/api/health")
def health():
    return jsonify({
        "ok": True,
        "model_exists": os.path.exists(MODEL_PATH),
        "voice_model_exists": os.path.exists(VOICE_MODEL_PATH)
    })

@app.post("/api/predict")
def predict():
    if "image" not in request.files:
        return jsonify({"error": "لطفاً یک تصویر انتخاب کنید."}), 400
    uploaded = request.files["image"]
    raw = uploaded.read()
    if not raw:
        return jsonify({"error": "فایل تصویر خالی است."}), 400
    arr = np.frombuffer(raw, np.uint8)
    image = cv2.imdecode(arr, cv2.IMREAD_COLOR)
    if image is None:
        return jsonify({"error": "فایل ارسالی تصویر معتبر نیست."}), 400

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    faces = face_detector.detectMultiScale(gray, 1.1, 5, minSize=(50, 50))
    if len(faces) == 0:
        faces = face_detector.detectMultiScale(gray, 1.05, 3, minSize=(35, 35))
        
    # اگر چهره پیدا نشد، همین‌جا خطا برمی‌گردد و مدل اجرا نمی‌شود
    if len(faces) == 0:
        return jsonify({"error": "لطفا عکس از چهره خود آپلود کنید"}), 400

    # از اینجا به بعد یعنی چهره پیدا شده
    areas = [w * h for (x, y, w, h) in faces]
    x, y, w, h = faces[int(np.argmax(areas))]
    mx, mb = int(w * 0.1), int(h * 0.15)
    x1, x2 = max(x - mx, 0), min(x + w + mx, gray.shape[1])
    y1, y2 = max(y, 0), min(y + h + mb, gray.shape[0])
    face = gray[y1:y2, x1:x2]

    face = cv2.resize(face, (48, 48), interpolation=cv2.INTER_AREA)
    face = (face.astype("float32") / 255.0).reshape(1, 48, 48, 1)
    probabilities = get_model().predict(face, verbose=0)[0]
    return jsonify({
        "emotions": make_results(probabilities, CLASSES),
        "face_found": True,
        "message": None
    })

@app.post("/api/predict-voice")
def predict_voice():
    if "audio" not in request.files:
        return jsonify({"error": "لطفاً یک فایل صوتی انتخاب کنید."}), 400
    uploaded = request.files["audio"]
    if not (uploaded.filename or "").lower().endswith(".wav"):
        return jsonify({"error": "فقط فایل صوتی با فرمت wav پذیرفته می‌شود."}), 400
    raw = uploaded.read()
    if not raw:
        return jsonify({"error": "فایل صوتی خالی است."}), 400

    try:
        x = voice_to_input(raw)
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception:
        return jsonify({"error": "فایل صوتی قابل خواندن نیست. مطمئن شوید یک فایل wav معتبر است."}), 400

    probabilities = get_voice_model().predict(x, verbose=0)[0]
    return jsonify({"emotions": make_results(probabilities, VOICE_CLASSES)})

@app.errorhandler(FileNotFoundError)
def missing_model(e):
    return jsonify({"error": str(e)}), 500

@app.errorhandler(ModelConfigError)
def bad_model_config(e):
    return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    # برای دسترسی فقط از رایانه‌ی خودتان. برای شبکه‌ی محلی host را تغییر دهید.
    app.run(host="127.0.0.1", port=5000, debug=True)
