require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Key Groq (ganti dengan key asli-mu)
const GROQ_API_KEY = process.env.GROQ_API_KEY; // PASTE KEY LENGKAP DI SINI

if (!GROQ_API_KEY) {
    console.error('Api key tidak ditemukan, silahkan buat dulu file .env dengan GROQ_API_KEY');
    process.exit(1);
};

// Endpoint untuk chat
app.post('/chat', async (req, res) => {
    const userMessage = req.body.message;

    if (!userMessage) {
        return res.status(400).json({ error: 'Pesan tidak boleh kosong' });
    }

    try {
        const response = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                model: 'llama-3.3-70b-versatile',
                messages: [{ role: 'user', content: userMessage }],
                temperature: 0.7,
            },
            {
                headers: {
                    'Authorization': `Bearer ${GROQ_API_KEY}`,
                    'Content-Type': 'application/json',
                }
            }
        );

        const botReply = response.data.choices[0].message.content;
        res.json({ reply: botReply });
    } catch (error) {
        console.error('Error dari Groq:', error.response?.data || error.message);
        res.status(500).json({ error: 'Gagal mendapatkan respons dari AI' });
    }
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});