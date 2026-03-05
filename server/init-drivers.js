import db from './db.js';

async function init() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS drivers (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                phone VARCHAR(50),
                status VARCHAR(50) DEFAULT 'Available',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log("Table drivers created or exists");

        // Add driver_id to orders if it doesn't exist
        try {
            await db.query('ALTER TABLE orders ADD COLUMN driver_id INT');
            console.log("Added driver_id to orders table");
        } catch (e) {
            console.log("driver_id column might already exist", e.message);
        }

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

init();
