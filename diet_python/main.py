from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import tensorflow as tf
import joblib
import os
import traceback

app = FastAPI(title="Diet ML API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Cek apakah file model ada di folder yang sama
MODEL_PATH = 'model_diet_tf.h5'
SCALER_PATH = 'scaler_diet.pkl'

print(f"Mencari file model di: {os.path.abspath(MODEL_PATH)}")

# ... (kode sebelumya)

try:
    if not os.path.exists(MODEL_PATH) or not os.path.exists(SCALER_PATH):
        print("PERINGATAN: File .h5 atau .pkl TIDAK DITEMUKAN di folder ini!")
        model = None
        scaler = None
    else:
        model = tf.keras.models.load_model(MODEL_PATH, compile=False)
        scaler = joblib.load(SCALER_PATH)
        print("STATUS: Model dan Scaler BERHASIL dimuat!")
except Exception as e:
    print(f"Error memuat file: {e}")
    model = None
    scaler = None


class UserData(BaseModel):
    usia: float
    berat: float
    tinggi: float
    gender: str
    aktivitas: str

@app.post("/predict")
async def predict_calories(user_data: UserData):
    # 1. Cek apakah model berhasil diload saat server menyala
    if model is None or scaler is None:
        raise HTTPException(
            status_code=500, 
            detail="Error 500: File model_diet_tf.h5 atau scaler_diet.pkl tidak ditemukan di folder backend-python!"
        )

    try:
        # 2. Sesuaikan nilai persis seperti Colab
        # Di Colab: Male = 1, Female = 0
        gender_encoded = 1 if user_data.gender.lower() == 'laki-laki' else 0
        
        # Di Colab: Minim = 1, Sedang = 2, Aktif = 3
        if user_data.aktivitas.lower() == 'minim':
            activity_encoded = 1
        elif user_data.aktivitas.lower() == 'sedang':
            activity_encoded = 2
        else:
            activity_encoded = 3

        # 3. Urutan Array HARUS: [Gender, Age, Weight, Height, Activity]
        raw_features = np.array([[
            gender_encoded,
            user_data.usia,
            user_data.berat,
            user_data.tinggi,
            activity_encoded
        ]], dtype=float) # Pastikan semua dianggap angka desimal (float)

        # 4. Prediksi
        scaled_features = scaler.transform(raw_features)
        prediksi = model.predict(scaled_features)
        
        hasil_kalori = int(np.round(prediksi[0][0]))

        if hasil_kalori < 1200:
            hasil_kalori = 1200

        return {
            "status": "success",
            "data": {
                "rekomendasi_kalori": hasil_kalori
            }
        }

    except Exception as e:
        # Menangkap error spesifik jika terjadi crash saat menghitung
        error_detail = traceback.format_exc()
        print("CRASH SAAT PREDIKSI:\n", error_detail) # Muncul di terminal VSC
        raise HTTPException(status_code=500, detail=f"Gagal memprediksi: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)