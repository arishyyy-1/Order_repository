import "reflect-metadata";
import { DataSource } from "typeorm";
import { Product } from "./entity/Product.js";
import { Order } from "./entity/Order.js";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false,
  synchronize: true,
  logging: false,
  entities: [Product, Order],
});