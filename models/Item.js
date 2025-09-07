import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    price: { type: Number, required: true, min: 0 },
    category: { type: String, index: true },
    imageUrl: String,
    stock: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);
