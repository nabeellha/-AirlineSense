
import re
import json
import numpy as np
import tensorflow as tf

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.preprocessing.text import tokenizer_from_json


# -----------------------------
# 1. Load models and settings
# -----------------------------

rnn_model = tf.keras.models.load_model("basic_rnn_model.keras")
lstm_model = tf.keras.models.load_model("lstm_model.keras")

with open("tokenizer.json", "r", encoding="utf-8") as file:
    tokenizer_data = json.load(file)

tokenizer = tokenizer_from_json(json.dumps(tokenizer_data))

with open("project_config.json", "r", encoding="utf-8") as file:
    config = json.load(file)

MAX_LEN = config["max_len"]
LABELS = config["labels"]


# -----------------------------
# 2. Create FastAPI application
# -----------------------------

app = FastAPI(
    title="Airline Sentiment Analysis API",
    description="Predict airline tweet sentiment using RNN and LSTM models.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# 3. Request format
# -----------------------------

class PredictionRequest(BaseModel):
    text: str
    model: str


# -----------------------------
# 4. Text preprocessing
# -----------------------------

def clean_text(text):
    text = text.lower()
    text = re.sub(r'http\S+|www\S+', '', text)
    text = re.sub(r'@\w+', '', text)
    text = re.sub(r'#', '', text)
    text = re.sub(r"[^a-z\s']", ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text


# -----------------------------
# 5. Prediction function
# -----------------------------

def predict_sentiment(text, selected_model):

    cleaned_text = clean_text(text)

    sequence = tokenizer.texts_to_sequences([cleaned_text])

    padded_sequence = pad_sequences(
        sequence,
        maxlen=MAX_LEN,
        padding="post",
        truncating="post"
    )

    if selected_model == "rnn":
        model = rnn_model
    else:
        model = lstm_model

    probabilities = model.predict(padded_sequence, verbose=0)[0]

    predicted_index = int(np.argmax(probabilities))
    sentiment = LABELS[predicted_index]
    confidence = float(probabilities[predicted_index]) * 100

    return {
        "sentiment": sentiment,
        "confidence": round(confidence, 2),
        "probabilities": {
            LABELS[i]: round(float(probabilities[i]) * 100, 2)
            for i in range(len(LABELS))
        },
        "model_used": selected_model.upper()
    }


# -----------------------------
# 6. API endpoints
# -----------------------------

@app.get("/")
def home():
    return {
        "message": "Airline Sentiment Analysis API is running!",
        "available_models": ["RNN", "LSTM"]
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/predict")
def predict(request: PredictionRequest):

    if not request.text.strip():
        return {"error": "Please enter some text."}

    selected_model = request.model.lower()

    if selected_model not in ["rnn", "lstm"]:
        return {"error": "Model must be either RNN or LSTM."}

    result = predict_sentiment(request.text, selected_model)

    return result
