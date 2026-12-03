import { EntitySchema } from "typeorm";

// Defines a table "products" in the database
export const Product = new EntitySchema({
  name: "Product",
  tableName: "products",
  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String },
    price: { type: "float" },
    image: { type: String, nullable: true },
  },
});
