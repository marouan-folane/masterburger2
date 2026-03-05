# Master Burger - Project Status & Roadmap

## 📊 Current Status

### ✅ What is Done (Frontend)
- **Modern UI/UX**: Professional design with a premium feel using Tailwind CSS and Framer Motion.
- **Responsive Layout**: Fully functional on mobile and desktop.
- **Pages Implemented**:
  - `Home`: Hero section, featured recipes, marquee, reviews, newsletter.
  - `Menu`: Categorized menu (Burgers, Tacos, Sandwiches, etc.) with filtering.
  - `Product Details`: Individual pages for all menu items.
  - `Offers`: Special promotions page.
  - `Contact`: Information and contact form.
- **Core Features**:
  - **Cart System**: Slide-out drawer with real-time total calculation.
  - **Global Map**: Location display.
  - **Admin Layout**: Dashboard with Sidebar and TopMenu (Static structure).
- **Branding**: Customized logos and color palette.

### ❌ What is Pending (Static to Dynamic Transition)
- **Node.js Backend**: An Express server to handle API requests.
- **MySQL Integration**: Replacing static `.ts` data files with a relational database.
- **Dynamic Menu**: Fetching menu items from the database instead of `menuData.ts`.
- **Dynamic Admin Panel**: Full CRUD (Create, Read, Update, Delete) for:
  - Products (Menu items)
  - Orders
  - Reviews
  - Drivers
- **Real-time Updates**: Integration for orders and notifications.

---

## 🚀 Roadmap: Moving to Node.js + MySQL

### 1. Database Schema (MySQL)

#### `categories` table
```sql
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    display_name VARCHAR(100) NOT NULL
);

INSERT INTO categories (name, display_name) VALUES 
('BURGER', 'Burgers'),
('TACOS', 'Tacos'),
('SANDWICH', 'Sandwiches'),
('POUTINE', 'Poutine'),
('SALADE', 'Salades'),
('PASTA', 'Pastas'),
('DESSERT', 'Desserts'),
('DRINK', 'Boissons');
```

#### `products` table
```sql
CREATE TABLE products (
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
```

### 2. Initial SQL Insert Examples

Run these commands to populate your MySQL database with current items:

```sql
INSERT INTO products (id, title, price, description, category_name, image_url, is_new, is_popular) VALUES
('b1', 'Classic', 28.00, 'Viande hachée, Oignon confit, Champignon', 'BURGER', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop', FALSE, FALSE),
('b2', 'Cheese Burger', 30.00, 'Viande hachée, Oignon confit, Champignon, Cheddar', 'BURGER', 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop', FALSE, TRUE),
('b5', 'Beldi Burger', 33.00, 'Viande hachée, tactouca, Aubergine cheddar', 'BURGER', 'https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?q=80&w=800&auto=format&fit=crop', TRUE, FALSE),
-- Add all other items from src/data/menuData.ts following this format
```

### 3. Backend Implementation Plan

1. **Initialize Backend**:
   - Create a `server/` directory.
   - Install dependencies: `npm install express mysql2 cors dotenv`.
2. **API Endpoints**:
   - `GET /api/products`: Fetch all public products.
   - `GET /api/products/:id`: Fetch specific product details.
   - `POST /api/orders`: Submit new orders.
3. **Admin Endpoints (Protected)**:
   - `POST /api/admin/products`: Create new product.
   - `PUT /api/admin/products/:id`: Update product.
   - `DELETE /api/admin/products/:id`: Remove product.
   - `GET /api/admin/orders`: List all orders for management.

### 4. Frontend Modification
- Replace `import { menuData } from '../data/menuData'` with `useEffect` fetches to the API.
- Update the Admin pages to use `axios` or `fetch` for real-time CRUD operations.
