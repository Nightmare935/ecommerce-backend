import mongoose from "mongoose";
import dotenv from "dotenv";
import Item from "./models/Item.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/ecom_demo";

const items = [
  { title: "Wireless Headphones", description: "Noise-cancelling over-ear", price: 2999, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1518441902113-c1d3b6ae2f24", stock: 50 },
  { title: "Running Shoes", description: "Lightweight & comfy", price: 1999, category: "Footwear", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff", stock: 100 },
  { title: "T-Shirt", description: "100% cotton", price: 499, category: "Apparel", imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f", stock: 200 },
  { title: "Smartwatch", description: "Fitness tracking", price: 3999, category: "Electronics", imageUrl: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f", stock: 30 }
];

async function run() {
  await mongoose.connect(MONGO_URI, { dbName: process.env.DB_NAME || undefined });
  await Item.deleteMany({});
  await Item.insertMany(items);
  console.log("Seeded items:", items.length);
  await mongoose.disconnect();
}

run().catch(err => { console.error(err); process.exit(1); });
