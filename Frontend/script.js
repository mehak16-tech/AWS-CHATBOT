document.getElementById('send-button').addEventListener('click', sendMessage);
document.getElementById('user-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// IMPORTANT: This URL will be replaced with the actual AWS API Gateway URL later.
const BOT_API_ENDPOINT = 'YOUR_AWS_API_GATEWAY_URL_HERE'; 

function displayMessage(text, sender) {
    const chatWindow = document.getElementById('chat-window');
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`);
    messageDiv.textContent = text;
    chatWindow.appendChild(messageDiv);
    // Scroll to the bottom to see the new message
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

async function sendMessage() {
    const inputField = document.getElementById('user-input');
    const message = inputField.value.trim();

    if (message === '') return;

    // 1. Display the user's message immediately
    displayMessage(message, 'user');
    
    // Clear the input field
    inputField.value = '';
    
    // Disable input while waiting for response
    inputField.disabled = true;
    document.getElementById('send-button').disabled = true;

    // 2. Placeholder: Show a thinking message (will be removed later)
    const thinkingMessage = '...Bot is thinking...';
    displayMessage(thinkingMessage, 'bot');
    
    // In a real scenario, we would now send the 'message' to the BOT_API_ENDPOINT
    // using the Fetch API. For now, we'll use a local mock response.

    try {
        // --- REAL API CALL (COMMENTED OUT FOR NOW) ---
        /*
        const response = await fetch(BOT_API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message }),
        });
        
        const data = await response.json();
        const botResponse = data.body.response; // Assuming this structure
        */
        
        // --- MOCK RESPONSE (For testing the front-end) ---
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
        const botResponse = `(Mock Response) You asked: "${message}". The API will answer soon!`;


        // 3. Remove the thinking message and display the actual response
        const chatWindow = document.getElementById('chat-window');
        chatWindow.removeChild(chatWindow.lastElementChild); // Remove "thinking..."
        displayMessage(botResponse, 'bot');
        
    } catch (error) {
        console.error('Error sending message:', error);
        displayMessage("Sorry, I'm having trouble connecting right now.", 'bot');
    } finally {
        // Re-enable input
        inputField.disabled = false;
        document.getElementById('send-button').disabled = false;
        inputField.focus(); // Keep the cursor ready
    }
}