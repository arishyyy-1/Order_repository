# Lab Task 1 – Order Placement (PERN + TypeORM)

## Run
1. Create the PostgreSQL database `web-engineering-db` (pgAdmin or `CREATE DATABASE "web-engineering-db";`).
   Edit `backend/.env` if your postgres password isn't 1234.
2. Backend:  `cd backend && npm install && npm start`   -> http://localhost:3000
   (tables `products` and `orders` are created automatically, and 6 sample products are added)
3. Frontend: `cd frontend && npm install && npm run dev` -> open the URL Vite prints

## API
- GET  /products        – all products
- POST /products        – { name, price, image }
- GET  /orders          – all placed orders
- POST /orders          – { items: [{ productId, quantity }] }  (total is calculated on the server)
