import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { AppDataSource } from "./data-source.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);

// Add some sample products the first time (when the table is empty)
const seedProducts = async () => {
  const productRepo = AppDataSource.getRepository("Product");
  const count = await productRepo.count();
  if (count === 0) {
    await productRepo.save([
      { name: "Burger", price: 450, image: "🍔" },
      { name: "Pizza", price: 1200, image: "🍕" },
      { name: "Fries", price: 250, image: "🍟" },
      { name: "Cold Drink", price: 120, image: "🥤" },
      { name: "Ice Cream", price: 200, image: "🍦" },
      { name: "Coffee", price: 350, image: "☕" },
    ]);
    console.log("Sample products added");
  }
};

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(async () => {
    console.log("DB connected");
    await seedProducts();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.log("DATABASE_URL is", process.env.DATABASE_URL ? "SET" : "MISSING");
    console.log("DB CONNECTION FAILED:", err.code, err.message, err.errors?.map(e => e.message));
  });
