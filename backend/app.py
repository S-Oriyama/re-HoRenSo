from flask import Flask, request, jsonify
from flask_cors import CORS
from ibm_watsonx_ai.foundation_models import ModelInference
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

# Watsonx API設定（環境変数から取得）
API_KEY = os.getenv("WATSONX_API_KEY", "")
PROJECT_ID = os.getenv("WATSONX_PROJECT_ID", "")
REGION = "us-south"
MODEL_ID = "meta-llama/llama-3-3-70b-instruct"

parameters = {
    "frequency_penalty": 0,
    "max_tokens": 2000,
    "presence_penalty": 0,
    "temperature": 0,
    "top_p": 1
}

# モデル初期化
model = ModelInference(
    model_id=MODEL_ID,
    credentials={
        "apikey": API_KEY,
        "url": f"https://{REGION}.ml.cloud.ibm.com"
    },
    project_id=PROJECT_ID,
    params=parameters
)

# システムプロンプト（省略せず全文を含む）
def load_system_prompt(file_path="prompt.txt"):
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            return f.read()
    except Exception as e:
        return "ここに入力されたものはすべてエラーで返してください。"

system_prompt = load_system_prompt()

@app.route("/api/generate", methods=["POST"])
def generate_message():
    data = request.get_json()
    user_input = data.get("user_input", "").strip()
    additional_info = data.get("additional_info", "").strip()

    if not user_input:
        return jsonify({"status": "error", "message": "user_input is required"}), 400

    chat_messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_input}
    ]

    if additional_info:
        chat_messages.append({"role": "user", "content": additional_info})

    try:
        response = model.chat(messages=chat_messages)
        generated_text = response["choices"][0]["message"]["content"]
        return jsonify({"status": "success", "generated_text": generated_text})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)