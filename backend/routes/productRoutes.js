import express from "express";
import { AppDataSource } from "../data-source.js";

const router = express.Router();
const productRepo = AppDataSource.getRepository("Product");

// GET all products (shown as cards on the frontend)
router.get("/", async (req, res) => {
  try {
    const products = await productRepo.find({ order: { id: "ASC" } });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new product (optional, to add more products)
router.post("/", async (req, res) => {
  try {
    const { name, price, image } = req.body;
    const product = productRepo.create({ name, price, image });
    const saved = await productRepo.save(product);
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
