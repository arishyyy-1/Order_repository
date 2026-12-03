import { EntitySchema } from "typeorm";

// Defines a table "orders" in the database
// items is stored as JSON: [{ productId, name, price, quantity, subtotal }]
export const Order = new EntitySchema({
  name: "Order",
  tableName: "orders",
  columns: {
    id: { type: Number, primary: true, generated: true },
    items: { type: "json" },
    total: { type: "float" },
    createdAt: { type: "timestamp", createDate: true },
  },
});
