
// backend/routes/recommendations.js
const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const db = admin.firestore();

router.get('/:productId', async (req, res) => {
    try {
        const productRef = db.collection('products').doc(req.params.productId);
        const doc = await productRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: "Product not found" });
        }

        const currentProduct = doc.data();

        // TEMPORARY: Just fetch other products from the same category
        const snapshot = await db.collection('products')
            .where('category', '==', currentProduct.category)
            .limit(5)
            .get();

        const suggestions = snapshot.docs
            .filter(d => d.id !== req.params.productId) // Current product ko remove karo
            .map(d => ({ id: d.id, ...d.data() }))
            .slice(0, 4);

        res.json(suggestions);
    } catch (error) {
        console.error("Temp Search Error:", error);
        res.status(500).json({ error: "Temporary fetch failed" });
    }
});

module.exports = router;