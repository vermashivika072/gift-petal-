const { OpenAI } = require("openai");
const { FieldValue } = require("firebase-admin/firestore"); // Use firebase-admin for backend

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateProductEmbedding(text) {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });
  
  // Convert the array into a Firestore Vector
  return FieldValue.vector(response.data[0].embedding);
}

module.exports = { generateProductEmbedding };