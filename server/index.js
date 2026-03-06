import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- PRODUCT ROUTES ---

// Get all products
app.get('/api/products', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT *, image_url as image FROM products ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Get product categories
app.get('/api/categories', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM categories');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch categories' });
    }
});

// Get products by category
app.get('/api/products/category/:categoryName', async (req, res) => {
    try {
        const { categoryName } = req.params;
        const [rows] = await db.query('SELECT *, image_url as image FROM products WHERE category_name = ?', [categoryName]);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch products by category' });
    }
});

// Get featured products (new or popular)
app.get('/api/products/featured', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT *, image_url as image FROM products WHERE is_new = 1 OR is_popular = 1');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch featured products' });
    }
});

// --- ADMIN ROUTES (Basic CRUD) ---

// Create product
app.post('/api/admin/products', async (req, res) => {
    const { id, title, price, description, category_name, image_url, is_new, is_popular } = req.body;
    try {
        await db.query(
            'INSERT INTO products (id, title, price, description, category_name, image_url, is_new, is_popular) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id, title, price, description, category_name, image_url, is_new || 0, is_popular || 0]
        );
        res.status(201).json({ message: 'Product created successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create product' });
    }
});

// Update product
app.put('/api/admin/products/:id', async (req, res) => {
    const { id } = req.params;
    const { title, price, description, category_name, image_url, is_new, is_popular } = req.body;
    try {
        await db.query(
            'UPDATE products SET title = ?, price = ?, description = ?, category_name = ?, image_url = ?, is_new = ?, is_popular = ? WHERE id = ?',
            [title, price, description, category_name, image_url, is_new, is_popular, id]
        );
        res.json({ message: 'Product updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update product' });
    }
});

// Delete product
app.delete('/api/admin/products/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM products WHERE id = ?', [id]);
        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete product' });
    }
});

// --- ORDER ROUTES ---

// Get all orders (Admin)
app.get('/api/admin/orders', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

// Update order status
app.patch('/api/admin/orders/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
        res.json({ message: 'Order status updated' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update order status' });
    }
});

// Delete order
app.delete('/api/admin/orders/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM orders WHERE id = ?', [id]);
        res.json({ message: 'Order deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete order' });
    }
});

// Get dashboard stats
app.get('/api/admin/stats', async (req, res) => {
    try {
        const [totalProducts] = await db.query('SELECT COUNT(*) as count FROM products');
        const [totalOrders] = await db.query('SELECT COUNT(*) as count FROM orders');
        const [totalRevenue] = await db.query('SELECT SUM(total_amount) as sum FROM orders WHERE status = "Delivered"');

        res.json({
            totalProducts: totalProducts[0].count,
            totalOrders: totalOrders[0].count,
            totalRevenue: totalRevenue[0].sum || 0
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// --- DRIVER ROUTES ---

// Get all drivers
app.get('/api/admin/drivers', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM drivers');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch drivers' });
    }
});

// Create driver
app.post('/api/admin/drivers', async (req, res) => {
    const { name, phone, status } = req.body;
    try {
        await db.query('INSERT INTO drivers (name, phone, status) VALUES (?, ?, ?)', [name, phone, status || 'Available']);
        res.status(201).json({ message: 'Driver created successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create driver' });
    }
});

// Update driver
app.put('/api/admin/drivers/:id', async (req, res) => {
    const { id } = req.params;
    const { name, phone, status } = req.body;
    try {
        await db.query('UPDATE drivers SET name = ?, phone = ?, status = ? WHERE id = ?', [name, phone, status, id]);
        res.json({ message: 'Driver updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update driver' });
    }
});

// Delete driver
app.delete('/api/admin/drivers/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM drivers WHERE id = ?', [id]);
        res.json({ message: 'Driver deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete driver' });
    }
});

// Assign driver to order
app.patch('/api/admin/orders/:id/driver', async (req, res) => {
    const { id } = req.params;
    const { driverId } = req.body;
    try {
        await db.query('UPDATE orders SET driver_id = ? WHERE id = ?', [driverId || null, id]);
        res.json({ message: 'Driver assigned to order' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to assign driver' });
    }
});

// Create Order (public)
app.post('/api/orders', async (req, res) => {
    const { customer_name, phone, address, items, total_amount, payment_method, order_type } = req.body;
    try {
        const orderNumber = 'ORD-' + Math.floor(Math.random() * 1000000);
        await db.query(`
            INSERT INTO orders (order_number, customer_name, phone, address, total_amount, payment_method, order_type, items)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [orderNumber, customer_name, phone, address, total_amount, payment_method, order_type || 'Livraison', JSON.stringify(items)]);
        res.status(201).json({ message: 'Order created', orderNumber });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create order' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
