const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');
const crypto = require('crypto');
const Razorpay = require('razorpay');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const serviceAccount = require('./serviceAccountKey.json');
if (!admin.apps.length) {
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
}

const db = admin.firestore();

const razorpay = new Razorpay({
    key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const PRODUCTS_COLLECTION = 'products';
const USERS_COLLECTION = 'users';
const ORDERS_COLLECTION = 'orders';
const DEFAULT_PRODUCT_IMAGE = '/images/gifting-bg.png';
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key';
const JWT_EXPIRY = '7d';
const VENDOR_ROLES = new Set(['vendor', 'admin']);

function cleanText(value) {
    return typeof value === 'string' ? value.trim() : '';
}

function normalizeEmail(value) {
    return cleanText(value).toLowerCase();
}

function normalizeTags(tags) {
    if (Array.isArray(tags)) {
        return tags.map(cleanText).filter(Boolean);
    }

    if (typeof tags === 'string') {
        return tags
            .split(',')
            .map(cleanText)
            .filter(Boolean);
    }

    return [];
}

function getTimestampMillis(value) {
    if (!value) return 0;
    if (typeof value.toMillis === 'function') return value.toMillis();
    if (typeof value._seconds === 'number') return value._seconds * 1000;
    return 0;
}

function normalizeRole(value) {
    const role = cleanText(value).toLowerCase();
    return role || 'customer';
}

function buildPublicUser(user = {}) {
    return {
        name: cleanText(user.name),
        email: normalizeEmail(user.email),
        role: normalizeRole(user.role),
    };
}

function signToken(user) {
    const publicUser = buildPublicUser(user);

    return jwt.sign(
        {
            email: publicUser.email,
            id: publicUser.email,
            name: publicUser.name,
            role: publicUser.role,
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRY }
    );
}

function buildAuthResponse(user) {
    const publicUser = buildPublicUser(user);

    return {
        success: true,
        token: signToken(publicUser),
        user: publicUser,
    };
}

function getBearerToken(req) {
    const authorization = req.headers.authorization || '';

    if (!authorization.startsWith('Bearer ')) {
        return null;
    }

    return authorization.slice('Bearer '.length).trim();
}

async function requireAuth(req, res, next) {
    try {
        const token = getBearerToken(req);
        if (!token) {
            return res.status(401).json({ error: 'Authentication token missing' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const email = normalizeEmail(decoded.email || decoded.id);
        if (!email) {
            return res.status(401).json({ error: 'Invalid authentication token' });
        }

        const userDoc = await db.collection(USERS_COLLECTION).doc(email).get();
        if (!userDoc.exists) {
            return res.status(401).json({ error: 'User session is no longer valid' });
        }

        req.user = buildPublicUser(userDoc.data());
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
}

function requireVendor(req, res, next) {
    if (!req.user || !VENDOR_ROLES.has(normalizeRole(req.user.role))) {
        return res.status(403).json({ error: 'Vendor access required' });
    }

    next();
}

function buildProductPayload(body) {
    const price = Number(body.price);
    const category = cleanText(body.category) || 'other';
    const occasion = cleanText(body.occasion);
    const care = cleanText(body.care);
    const description = cleanText(body.description) || cleanText(body.desc);
    const tags = normalizeTags(body.tags);
    const image = cleanText(body.image) || cleanText(body.imgSrc) || cleanText(body.imageUrl) || DEFAULT_PRODUCT_IMAGE;
    const model3d = cleanText(body.model3d);

    return {
        name: cleanText(body.name),
        price,
        category,
        occasion,
        care,
        description,
        desc: description,
        image,
        imgSrc: image,
        model3d,
        tags: [...new Set([category, occasion, care, ...tags].filter(Boolean))],
    };
}

// AUTH ROUTES
app.post('/api/auth/register', async (req, res) => {
    try {
        const name = cleanText(req.body.name);
        const email = normalizeEmail(req.body.email);
        const password = String(req.body.password || '');

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email, and password are required' });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters' });
        }

        const userRef = db.collection(USERS_COLLECTION).doc(email);
        const existingUser = await userRef.get();
        if (existingUser.exists) {
            return res.status(409).json({ error: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userRecord = {
            name,
            email,
            password: hashedPassword,
            role: 'customer',
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        };

        await userRef.set(userRecord);
        return res.status(201).json(buildAuthResponse(userRecord));
    } catch (error) {
        console.error('Registration failed:', error);
        return res.status(500).json({ error: 'Registration failed' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const email = normalizeEmail(req.body.email);
        const password = String(req.body.password || '');
        const expectedRole = normalizeRole(req.body.expectedRole);

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const userDoc = await db.collection(USERS_COLLECTION).doc(email).get();
        if (!userDoc.exists) {
            return res.status(404).json({ error: 'User not found' });
        }

        const user = userDoc.data();
        const isMatch = await bcrypt.compare(password, user.password || '');
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const publicUser = buildPublicUser(user);
        if (expectedRole === 'vendor' && !VENDOR_ROLES.has(publicUser.role)) {
            return res.status(403).json({ error: 'This account does not have vendor access' });
        }

        return res.status(200).json(buildAuthResponse(user));
    } catch (error) {
        console.error('Login failed:', error);
        return res.status(500).json({ error: 'Login error' });
    }
});

app.get('/api/auth/me', requireAuth, async (req, res) => {
    return res.status(200).json({ success: true, user: req.user });
});

// PRODUCT ROUTES
app.post('/api/products/add', requireAuth, requireVendor, async (req, res) => {
    try {
        const product = buildProductPayload(req.body || {});
        if (!product.name || Number.isNaN(product.price) || product.price <= 0) {
            return res.status(400).json({ error: 'Product name and a valid price are required' });
        }

        const docData = {
            ...product,
            vendorEmail: req.user.email,
            vendorName: req.user.name,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        };

        const docRef = await db.collection(PRODUCTS_COLLECTION).add(docData);
        return res.status(201).json({
            success: true,
            id: docRef.id,
            product: {
                id: docRef.id,
                ...product,
                vendorEmail: req.user.email,
                vendorName: req.user.name,
            },
        });
    } catch (error) {
        console.error('Product save error:', error);
        return res.status(500).json({ error: 'Failed to save product' });
    }
});

app.get('/api/products', async (req, res) => {
    try {
        const snapshot = await db.collection(PRODUCTS_COLLECTION).get();
        const list = snapshot.docs
            .map((doc) => ({ id: doc.id, ...doc.data() }))
            .sort((a, b) => getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt));

        return res.status(200).json(list);
    } catch (error) {
        console.error('Product fetch error:', error);
        return res.status(500).json({ error: 'Failed to fetch products' });
    }
});

app.delete('/api/products/:id', requireAuth, requireVendor, async (req, res) => {
    try {
        const productRef = db.collection(PRODUCTS_COLLECTION).doc(req.params.id);
        const productDoc = await productRef.get();

        if (!productDoc.exists) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const product = productDoc.data();
        const canDelete =
            req.user.role === 'admin' ||
            !product.vendorEmail ||
            normalizeEmail(product.vendorEmail) === req.user.email;

        if (!canDelete) {
            return res.status(403).json({ error: 'You can only delete your own products' });
        }

        await productRef.delete();
        return res.status(200).json({ success: true });
    } catch (error) {
        console.error('Product delete error:', error);
        return res.status(500).json({ error: 'Failed to delete product' });
    }
});

// PAYMENT ROUTES
app.post('/api/payment/create-order', requireAuth, async (req, res) => {
    try {
        const amount = Number(req.body.amount);
        if (Number.isNaN(amount) || amount <= 0) {
            return res.status(400).json({ error: 'A valid payment amount is required' });
        }

        const order = await razorpay.orders.create({
            amount: Math.round(amount * 100),
            currency: 'INR',
            receipt: `gift_rcpt_${Date.now()}`,
        });

        return res.status(200).json(order);
    } catch (error) {
        console.error('Razorpay order error:', error);
        return res.status(500).json({ error: 'Razorpay error' });
    }
});

app.post('/api/payment/verify', requireAuth, async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderData } = req.body;
        const body = `${razorpay_order_id}|${razorpay_payment_id}`;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest('hex');

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({ success: false, error: 'Invalid payment signature' });
        }

        const parsedAmount = Number(orderData?.amount);
        const finalOrder = {
            customerEmail: req.user.email,
            customerName: req.user.name,
            address: orderData?.address || {},
            amount: Number.isNaN(parsedAmount) ? 0 : parsedAmount,
            items: Array.isArray(orderData?.items) ? orderData.items : [],
            paymentMethod: 'Razorpay',
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            status: 'Paid',
            processedAt: admin.firestore.FieldValue.serverTimestamp(),
        };

        const docRef = await db.collection(ORDERS_COLLECTION).add(finalOrder);
        return res.status(200).json({ success: true, orderId: docRef.id });
    } catch (error) {
        console.error('Payment verification error:', error);
        return res.status(500).json({ error: 'Verification failed' });
    }
});

app.get('/api/orders', requireAuth, requireVendor, async (req, res) => {
    try {
        const snapshot = await db.collection(ORDERS_COLLECTION).get();
        const list = snapshot.docs
            .map((doc) => ({ id: doc.id, ...doc.data() }))
            .sort((a, b) => getTimestampMillis(b.processedAt) - getTimestampMillis(a.processedAt));

        return res.status(200).json(list);
    } catch (error) {
        console.error('Order fetch error:', error);
        return res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

// AI RECOMMENDATION ROUTE
app.post('/api/ai/recommend', async (req, res) => {
    try {
        const occasion = cleanText(req.body.occasion);
        const relation = cleanText(req.body.relation);
        const budget = cleanText(req.body.budget);
        const snapshot = await db.collection(PRODUCTS_COLLECTION).get();
        const allProducts = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

        let minPrice = 0;
        let maxPrice = 100000;

        if (budget.includes('500') && budget.toLowerCase().includes('under')) {
            maxPrice = 500;
        } else if (budget.includes('1500') && !budget.toLowerCase().includes('premium')) {
            minPrice = 500;
            maxPrice = 1500;
        } else if (budget.toLowerCase().includes('premium') || budget.includes('1500+')) {
            minPrice = 1500;
            maxPrice = 50000;
        }

        const filtered = allProducts.filter((product) => {
            const price = Number(product.price);
            const productTags = Array.isArray(product.tags) ? product.tags : [];
            const loweredTags = productTags.map((tag) => cleanText(tag).toLowerCase()).filter(Boolean);
            const isInBudget = price >= minPrice && price <= maxPrice;

            const occasionMatch =
                cleanText(product.category).toLowerCase() === occasion.toLowerCase() ||
                cleanText(product.occasion).toLowerCase() === occasion.toLowerCase() ||
                loweredTags.includes(occasion.toLowerCase());

            const relationMatch =
                cleanText(product.description).toLowerCase().includes(relation.toLowerCase()) ||
                loweredTags.includes(relation.toLowerCase());

            return isInBudget && (occasionMatch || relationMatch);
        });

        return res.status(200).json(filtered.length > 0 ? filtered : allProducts.slice(0, 4));
    } catch (error) {
        console.error('AI Recommend Error:', error);
        return res.status(500).json({ error: 'Failed to get recommendations' });
    }
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Gift Petals Backend Active on Port ${PORT}`);
});
