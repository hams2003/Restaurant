document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("chatbot-button").addEventListener("click", function () {
        document.getElementById("chatbot-container").style.display = "flex";
    });

    document.getElementById("close-chatbot").addEventListener("click", function () {
        document.getElementById("chatbot-container").style.display = "none";
    });

    document.getElementById("send-message").addEventListener("click", function () {
        sendMessage();
    });

    document.getElementById("chatbot-input").addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });
});

function sendMessage() {
    const inputField = document.getElementById("chatbot-input");
    const message = inputField.value.trim();
    
    if (message === "") return;

    addMessage(message, "user-message");
    inputField.value = "";

    fetchRecipeFromGemini(message);
}

function addMessage(text, className) {
    const messageDiv = document.createElement("div");
    messageDiv.className = className;
    messageDiv.innerText = text;
    document.getElementById("chatbot-messages").appendChild(messageDiv);
    document.getElementById("chatbot-messages").scrollTop = document.getElementById("chatbot-messages").scrollHeight;
}

function fetchRecipeFromGemini(userInput) {
    const API_KEY = "AIzaSyDM-oLNiv4OZkPgM5MyyQ3Zni_CYFVB1kk";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

    const requestData = {
        contents: [{ parts: [{ text: userInput }] }]
    };

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(requestData)
    })
    .then(response => response.json())
    .then(data => {
        if (data && data.candidates && data.candidates.length > 0) {
            const recipeResponse = data.candidates[0].content.parts[0].text;
            addMessage(recipeResponse, "bot-message");
        } else {
            addMessage("❌ لم أتمكن من العثور على وصفة، حاول مرة أخرى!", "bot-message");
        }
    })
    .catch(error => {
        addMessage("❌ حدث خطأ أثناء جلب الوصفة، حاول مرة أخرى لاحقًا!", "bot-message");
    });
}
