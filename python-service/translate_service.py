from flask import Flask, request, jsonify
from deep_translator import GoogleTranslator
import time

app = Flask(__name__)

def split_text(text, max_chars=1000):
    chunks = []
    start = 0
    while start < len(text):
        chunks.append(text[start:start+max_chars])
        start += max_chars
    return chunks

@app.route("/translate", methods=["POST"])
def translate():
    data = request.json
    text = data.get("text", "")

    translator = GoogleTranslator(source='en', target='vi')

    chunks = split_text(text)
    result = []

    for c in chunks:
        try:
            translated = translator.translate(c)
            result.append(translated)
            time.sleep(0.5)  # tránh bị block
        except Exception as e:
            print("ERROR:", str(e))
            result.append("[FAILED CHUNK]")

    return jsonify({
        "translated": "\n".join(result)
    })

if __name__ == "__main__":
    app.run(port=5000)