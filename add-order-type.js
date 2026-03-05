const mysql = require('mysql2/promise');
require('dotenv').config();

async function migrate() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });

    console.log('Migrating orders table...');

    try {
        // Add order_type column
        await connection.query(`
      ALTER TABLE orders 
      ADD COLUMN IF NOT EXISTS order_type ENUM('Emporter', 'Livraison') DEFAULT 'Emporter'
    `);

        // Add phone column while we're at it, useful for delivery
        await connection.query(`
      ALTER TABLE orders 
      ADD COLUMN IF NOT EXISTS phone VARCHAR(20)
    `);

        console.log('Migration successful!');
    } catch (err) {
        if (err.code === 'ER_DUP_COLUMN') {
            console.log('Columns already exist, skipping...');
        } else {
            console.error('Migration failed:', err);
        }
    } finally {
        await connection.end();
    }
}

migrate();
