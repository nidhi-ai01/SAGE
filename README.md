SAGE AI - YOUR AI TUTOR
🔹 1. Clone the Repository
git clone https://github.com/RithikaReddy07/sage.git
cd sage

🔹 2. Create Virtual Environment
python3 -m venv venv
source venv/bin/activate   # For Mac/Linux

🔹 3. Install Dependencies
pip install -r requirements.txt
(If requirements.txt is not available, install manually)
pip install flask flask-cors requests

🔹 4. Install and Run Ollama (Local AI Model)
Install Ollama:
brew install ollama
Start Ollama:
ollama serve
Run AI Model:
ollama run llama3

🔹 5. Run Backend Server
cd backend
python app.py
Server will start at: http://127.0.0.1:5000

🔹 6. Run Frontend
Open chat.html using Live Server or directly in browser:
http://localhost:5500/chat.html

✅ You're Ready!
Ask any question and SAGE_AI will generate intelligent answers using a local AI model.
