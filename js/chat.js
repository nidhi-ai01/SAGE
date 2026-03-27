const sendBtn = document.getElementById("sendBtn");
const input = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

sendBtn.addEventListener("click", sendMessage);

async function sendMessage() {
    const message = input.value.trim();
    if (!message) return;

    addMessage(message, "user");
    input.value = "";

    try {
        const response = await fetch("http://127.0.0.1:5000/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                subject: "python", // later you can make this dynamic
                question: message
            })
        });

        const data = await response.json();
        addMessage(data.answer, "bot");

    } catch (error) {
        addMessage("⚠️ Backend connection failed", "bot");
        console.error(error);
    }
}

function addMessage(content, type) {
    const div = document.createElement("div");
    div.className = type === "user" ? "user-msg" : "bot-msg";

    div.innerText = content;
    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Enter key support
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});