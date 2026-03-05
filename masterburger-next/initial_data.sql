-- MySQL Script to populate Master Burger Database with Local Images

-- Create Tables if they don't exist
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    display_name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(10) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    description TEXT,
    category_name VARCHAR(50),
    image_url TEXT,
    is_new BOOLEAN DEFAULT FALSE,
    is_popular BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_name) REFERENCES categories(name)
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_number VARCHAR(20) NOT NULL UNIQUE,
    customer_name VARCHAR(255) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Preparing',
    payment_method VARCHAR(50) DEFAULT 'Cash',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id VARCHAR(10),
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Insert Categories
INSERT IGNORE INTO categories (name, display_name) VALUES 
('BURGER', 'Burgers'),
('TACOS', 'Tacos'),
('SANDWICH', 'Sandwiches'),
('POUTINE', 'Poutine'),
('SALADE', 'Salades'),
('PASTA', 'Pastas'),
('DESSERT', 'Desserts'),
('DRINK', 'Boissons');

-- Insert Products with LOCAL IMAGES from /public
INSERT IGNORE INTO products (id, title, price, description, category_name, image_url, is_new, is_popular) VALUES
-- BURGERS (Using local sandwich image as placeholder)
('b1', 'Classic', 28, 'Viande hachée, Oignon confit, Champignon', 'BURGER', '/sandwish.webp', 0, 0),
('b2', 'Cheese Burger', 30, 'Viande hachée, Oignon confit, Champignon, Cheddar', 'BURGER', '/sandwish.webp', 0, 1),
('b3', 'Star Burger', 33, 'Viande hachée, Oignon confit, Champignon, Cheddar, Oeuf', 'BURGER', '/sandwish.webp', 0, 0),
('b4', 'Fish Burger', 33, 'Poisson pané, Sauce tartare', 'BURGER', '/sandwish.webp', 0, 0),
('b5', 'Beldi Burger', 33, 'Viande hachée, tactouca, Aubergine cheddar', 'BURGER', '/sandwish.webp', 1, 0),
('b6', 'Chicken Burger', 32, 'Poulet pané', 'BURGER', '/sandwish.webp', 0, 0),
('b7', 'Kid Burger', 26, 'Viande hachée, Cheddar', 'BURGER', '/sandwish.webp', 0, 0),
('b8', 'Double Cheese', 43, '2 Viande hachée, 2 Cheddar, Champignon, Oignon confit', 'BURGER', '/sandwish.webp', 0, 0),
('b9', 'Smoky BBQ', 44, 'Steak V.H, Dinde Fumé, Tomate, Iceberg, Oignon grillé, Cheddar, BBQ & Ketchup sauce', 'BURGER', '/sandwish.webp', 0, 1),

-- SANDWICHES
('s1', 'Chicken Crispy', 38, 'Poulet crispy, Cheddar, Oignon, Sauce aux choix', 'SANDWICH', '/sandwish.webp', 0, 0),
('s2', 'Tictac', 36, 'Poulet, Mozzarella, Sauce aux choix, Oignon, Cornichon, Salade', 'SANDWICH', '/sandwish.webp', 0, 0),
('s3', 'Nuggets Sandwich', 34, '4 pièces nuggets, Fromage, Sauce aux choix', 'SANDWICH', '/sandwish.webp', 0, 0),
('s4', 'Double Viande', 44, '2 pièces Viandes Hachée, Cheddar, Sauce aux choix, Oignon frais', 'SANDWICH', '/sandwish.webp', 0, 0),

-- TACOS
('t1', 'Mexicain Viande Hachée', 37, NULL, 'TACOS', '/tacos.jpeg', 0, 0),
('t2', 'West Coast Poulet', 36, NULL, 'TACOS', '/tacos.jpeg', 0, 0),
('t3', 'Nugget Poulet', 34, NULL, 'TACOS', '/tacos.jpeg', 0, 0),
('t4', 'Chicken Cheddar', 39, NULL, 'TACOS', '/tacos.jpeg', 0, 0),
('t5', 'Cordon Bleu', 39, NULL, 'TACOS', '/tacos.jpeg', 0, 0),
('t6', 'Mix', 45, NULL, 'TACOS', '/tacos.jpeg', 0, 1),

-- POUTINE
('p1', 'Poutine Classic', 22, 'Sauce poutine, Frites, Fromage', 'POUTINE', '/Poutine-viande-hache.avif', 0, 0),
('p2', 'Poutine Poulet', 33, NULL, 'POUTINE', '/Poutine-viande-hache.avif', 0, 0),
('p3', 'Poutine Viande Hachée', 34, NULL, 'POUTINE', '/Poutine-viande-hache.avif', 0, 0),

-- SALADE
('sal1', 'Home Salade', 28, 'Tomate cerise, Salade, Thon, Pates, Poulet, Carotte, Haricot vert, Brocoli, Riz, Ebly, Lentilles, Maïs, Pois chiche, Pomme de terre, Courgette, Concombre', 'SALADE', '/home-salade.avif', 0, 1),

-- PASTA
('pas1', 'Sauce Bolognaise Fromage', 38, 'Choix: Spaghitti, Penné, Tagliatelle (+5dh)', 'PASTA', '/Sauce-Bolognaise-Fromage.jpg', 0, 0),
('pas2', 'Sauce Champignon Poulet', 36, 'Choix: Spaghitti, Penné, Tagliatelle (+5dh)', 'PASTA', '/Sauce-Champignon-Poulet.avif', 0, 0),

-- DESSERT
('d1', 'Crème Brûlée', 15, NULL, 'DESSERT', '/creme-brulee.webp', 0, 0),
('d2', 'Tiramisu', 15, NULL, 'DESSERT', '/tiramesu.jpg', 0, 0),

-- DRINKS
('dr1', 'Soda (Can)', 6, NULL, 'DRINK', '/soda.avif', 0, 0),
('dr2', 'Soda (Bottle)', 10, NULL, 'DRINK', '/soda.avif', 0, 0),
('dr3', 'Water', 5, NULL, 'DRINK', '/water.webp', 0, 0);

-- Insert Sample Orders
INSERT IGNORE INTO orders (order_number, customer_name, total_amount, status, payment_method) VALUES
('#ORD-7352', 'Ahmed Benali', 85.00, 'Preparing', 'Cash'),
('#ORD-7351', 'Sarah Idrissi', 129.00, 'Delivered', 'Card'),
('#ORD-7350', 'Karim Tazi', 135.00, 'Delivered', 'Cash');

-- Insert Sample Order Items
INSERT IGNORE INTO order_items (order_id, product_id, quantity, price) VALUES
(1, 'b2', 2, 30.00),
(1, 'p1', 1, 25.00),
(2, 'b9', 1, 129.00);
