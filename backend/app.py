from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return {"status": "SAGE AI backend running"}

@app.route('/ask', methods=['POST'])
def ask():
    data = request.get_json()
    question = data.get("question", "")
    subject = data.get("subject", "")

    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "llama3",
                "prompt": f"""
You are SAGE_AI, an intelligent tutor.

Subject: {subject}

Answer clearly, accurately, and in a simple way.
Question: {question}
""",
                "stream": False
            }
        )

        result = response.json()
        answer = result["response"]

        return jsonify({"answer": answer})

    except Exception as e:
        return jsonify({
            "answer": "⚠️ Error connecting to local AI model."
        })
if __name__ == '__main__':
    app.run(debug=True)