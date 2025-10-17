// --- Core Module Imports ---
// We import 'express' for the framework and 'cors' and 'os' for specific requirements.
const express = require('express');
const cors = require('cors');
const os = require('os'); // Used for printing system info on server start
const http = require('http'); // The 'http' module is implicitly used by Express, 
                             // but we simulate its logging function using Express middleware.

// --- Application Setup ---
const app = express();
const PORT = 4000;

// --- Simulated Product Database ---
let products = [
    { id: 1, name: 'Wireless Mechanical Keyboard', price: 99.99, category: 'Electronics' },
    { id: 2, name: 'Ergonomic Office Chair', price: 249.00, category: 'Furniture' },
    { id: 3, name: '4K Monitor 32-inch', price: 399.50, category: 'Electronics' }
];

// Simple utility to generate the next product ID
const getNextId = () => {
    const maxId = products.reduce((max, product) => Math.max(max, product.id), 0);
    return maxId + 1;
};

// --- Middleware (Common to all routes) ---

// 1. CORS Middleware: Enables cross-origin requests
app.use(cors());

// 2. express.json() Middleware: Parses incoming request bodies with JSON payloads
app.use(express.json());

// 3. Request Logging Middleware (using the principles of the 'http' request object)
app.use((req, res, next) => {
    // Log the request method and URL, which are fundamental properties 
    // accessible via the underlying http.IncomingMessage object (req)
    const timestamp = new Date().toISOString();
    console.log(`[HTTP Request Log] ${timestamp} - Method: ${req.method}, URL: ${req.url}`);
    next();
});

// --- Product Routes (Simulating routes/products.js) ---

// GET /products
// Sends all available products as a JSON response.
app.get('/products', (req, res) => {
    console.log('Sending all products data.');
    res.json(products);
});

// POST /products
// Adds a new product using the request body.
app.post('/products', (req, res) => {
    const newProduct = req.body;

    // Basic Validation
    if (!newProduct.name || typeof newProduct.price === 'undefined') {
        return res.status(400).json({ error: 'Product must include a name and price.' });
    }

    // Assign a unique ID and default category if missing
    newProduct.id = getNextId();
    newProduct.category = newProduct.category || 'Uncategorized';
    
    products.push(newProduct);
    console.log(`Added new product: ${newProduct.name} (ID: ${newProduct.id})`);
    
    // Respond with the newly created product and 201 Created status
    res.status(201).json(newProduct);
});


// --- Server Start ---
app.listen(PORT, () => {
    console.log('--------------------------------------------------');
    console.log(`🚀 E-commerce API Server is running on port ${PORT}`);
    console.log('--------------------------------------------------');
    
    // System Info using 'os' module
    console.log('System Information:');
    console.log(`Platform: ${os.platform()}`);
    console.log(`CPU Architecture: ${os.arch()}`);
    console.log(`CPU Cores: ${os.cpus().length}`);
    console.log('--------------------------------------------------');
    console.log('API Endpoints:');
    console.log(`GET /products   (To retrieve all products)`);
    console.log(`POST /products  (To add a new product)`);
    console.log('--------------------------------------------------');
});