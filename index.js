import 'dotenv/config';
import express from 'express';
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
const port = 3000;

// Pastikan penulisan GoogleGenAI benar (G dan AI huruf besar)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

app.use(express.json());
app.use(express.static('public'));

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        // INI KUNCINYA: Berikan instruksi agar Gemini tahu dia jualan Canaria
        const prompt = `
            Kamu adalah asisten penjualan produk 'Canaria'. 
            Produk utama: 
            1. Selai Kenari (enak, creamy, sehat).
            2. Tepung Kenari (bebas gluten, cocok untuk baking).
            Tugasmu:
            - Jawab pertanyaan tentang manfaat kacang kenari.
            - Berikan rekomendasi penggunaan produk (misal: tepung untuk cookies).
            - Bersikap ramah, informatif, dan persuasif (mengajak membeli).
            - Jika ditanya hal di luar produk atau resep makanan, arahkan kembali ke Canaria.
            
            Pertanyaan User: ${message}
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const reply = response.text();
        res.json({ reply });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Gagal memanggil AI" });
    }
});

app.listen(port, () => {
    console.log(`Chatbot Canaria aktif di http://localhost:${port}`);
});