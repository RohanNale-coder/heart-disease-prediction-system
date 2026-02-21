from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import joblib
import numpy as np

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
model = joblib.load("model.pkl")
scaler = joblib.load("scaler.pkl")

@app.get("/")
def home():
    return {"message": "Heart Disease Prediction API Running"}

@app.post("/predict")
def predict(data: dict):
    features = np.array([[
        data["age"],
        data["sex"],
        data["chest_pain_type"],
        data["resting_bp"],
        data["cholesterol"],
        data["fasting_blood_sugar"],
        data["resting_ecg"],
        data["max_heart_rate"],
        data["exercise_angina"],
        data["oldpeak"],
        data["st_slope"]
    ]])

    features = scaler.transform(features)
    prediction = model.predict(features)

    return {
        "prediction": int(prediction[0]),
        "result": "Heart Disease Detected" if prediction[0] == 1 else "Normal"
    }