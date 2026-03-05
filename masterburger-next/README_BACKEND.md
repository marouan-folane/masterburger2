# Master Burger Backend Setup

Follow these steps to get the dynamic backend running:

## 1. Setup MySQL
1. Make sure you have **MySQL** installed and running on your system.
2. Create a database named `masterburger_db`.
3. Open a terminal or MySQL workbench and run the content of `initial_data.sql` to create the tables and seed the data.

## 2. Configure Environment
1. Open the `.env` file in the root directory.
2. Update `DB_USER` and `DB_PASSWORD` with your MySQL credentials.
   ```env
   DB_USER=your_username
   DB_PASSWORD=your_password
   ```

## 3. Run the Application
You can now run both the Frontend and the Backend simultaneously using a single command:

```bash
npm run dev:all
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/products

## 4. Admin CRUD
The admin endpoints are available at:
- `POST /api/admin/products`
- `PUT /api/admin/products/:id`
- `DELETE /api/admin/products/:id`

These can be integrated into the Admin Dashboard pages in the next step.
