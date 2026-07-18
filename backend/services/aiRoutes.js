const express = require('express');
const router = express.Router();
// If you have a controller file, import it here, otherwise put logic here
const { OpenAI } = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post('/find-gifts', async (req, res) => {
    try {
        const { message } = req.body;
        
        // 1. Generate embedding for the user's message
        const response = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input: message,
        });
        const userVector = response.data[0].embedding;

        // 2. Here you would add your Firestore logic to find the nearest match
        // For now, let's send a success message to test the connection
        res.json({ reply: `Searching for ${message} using AI...` });
        
    } catch (error) {
        console.error("AI Route Error:", error);
        res.status(500).json({ error: "Failed to process AI request" });
    }
});

module.exports = router;