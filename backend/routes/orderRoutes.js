import express from "express";
import { AppDataSource } from "../data-source.js";

const router = express.Router();
const orderRepo = AppDataSource.getRepository("Order");
const productRepo = AppDataSource.getRepository("Product");

// POST place an order
// body: { items: [{ productId, quantity }] }
router.post("/", async (req, res) => {
  try {
    const { items } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    // Use prices from the DB (not from the browser) to calculate the bill
    const orderItems = [];
    let total = 0;
    for (const item of items) {
      const product = await productRepo.findOneBy({ id: item.productId });
      if (!product) {
        return res.status(400).json({ error: `Product ${item.productId} not found` });
      }
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ error: "Invalid quantity" });
      }
      const subtotal = product.price * quantity;
      total += subtotal;
      orderItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        subtotal,
      });
    }

    const order = orderRepo.create({ items: orderItems, total });
    const saved = await orderRepo.save(order);
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all placed orders
router.get("/", async (req, res) => {
  try {
    const orders = await orderRepo.find({ order: { id: "DESC" } });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
