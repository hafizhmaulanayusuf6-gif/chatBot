const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// Fungsi menampilkan pesan di chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    messageDiv.textContent = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Fungsi memanggil backend
async function getBotReply(userText) {
    try {
        const response = await fetch('http://localhost:3000/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userText })
        });

        if (!response.ok) {
            throw new Error('Server error');
        }

        const data = await response.json();
        return data.reply || 'Maaf, tidak ada respons.';
    } catch (error) {
        console.error('Error:', error);
        return 'Terjadi kesalahan. Coba lagi nanti.';
    }
}

// Fungsi kirim pesan
async function handleSend() {
    const userText = userInput.value.trim();
    if (userText === '') return;

    addMessage(userText, 'user');
    userInput.value = '';

    // Tampilkan indikator "mengetik"
    const loadingMsg = document.createElement('div');
    loadingMsg.classList.add('message', 'bot-message');
    loadingMsg.textContent = '🤔 ...';
    chatBox.appendChild(loadingMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

    const reply = await getBotReply(userText);
    // Hapus indikator loading
    chatBox.removeChild(loadingMsg);
    addMessage(reply, 'bot');
}

// Event listener
sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});

// Pesan sambutan
window.onload = () => {
    addMessage('Hai! Saya chatbot AI. Tanyakan apa saja!', 'bot');
};