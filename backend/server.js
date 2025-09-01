const express = require('express');
const cors = require('cors');
const { users, products, carts } = require('./data');

const app = express();
app.use(cors());
app.use(express.json());

// --- AUTH ---
// Login endpoint
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) return res.json({ success: true, username });
    res.status(401).json({ success: false, message: 'Invalid credentials' });
});

// --- PRODUCTS ---
app.get('/api/products', (req, res) => {
    res.json(products);
});

// --- CART ---
app.get('/api/cart/:username', (req, res) => {
    const { username } = req.params;
    res.json(carts[username] || []);
});

app.post('/api/cart/:username', (req, res) => {
    const { username } = req.params;
    const { productId, quantity } = req.body;

    if (!carts[username]) carts[username] = [];
    const itemIndex = carts[username].findIndex(item => item.productId === productId);

    if (itemIndex > -1) {
        carts[username][itemIndex].quantity += quantity;
    } else {
        carts[username].push({ productId, quantity });
    }

    res.json(carts[username]);
});

app.listen(3000, () => {
    console.log('Backend running on http://localhost:3000');
});
