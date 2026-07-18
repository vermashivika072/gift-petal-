const express = require('express');
const router = express.Router();
const { generateProductEmbedding } = require('../services/aiService');
// Replace with your actual Product model
const Product = require('../models/Product'); 

// POST: Add a new gift with AI vector
router.post('/add', async (req, res) => {
  try {
    const { name, description, price, category, imageUrl } = req.body;

    // Generate mathematical vector based on name and description
    const textToEmbed = `${name} ${description}`;
    const vector = await generateProductEmbedding(textToEmbed);

    const newProduct = new Product({
      name,
      description,
      price,
      category,
      imageUrl,
      embedding: vector // This stores the AI data
    });

    await newProduct.save();
    res.status(201).json({ message: "Gift added successfully with AI data!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;