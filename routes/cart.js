import express from "express";
import Cart from "../models/Cart.js";
import Item from "../models/Item.js";
import { authRequired } from "../middleware/auth.js";

const router = express.Router();

// Get my cart
router.get("/", authRequired, async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.item");
  res.json(cart || { items: [] });
});

// Add item to cart
router.post("/add", authRequired, async (req, res) => {
  const { itemId, qty = 1 } = req.body;
  const item = await Item.findById(itemId);
  if (!item) return res.status(404).json({ error: "Item not found" });
  const cart = await Cart.findOneAndUpdate(
    { user: req.user.id, "items.item": { $ne: itemId } },
    { $push: { items: { item: itemId, qty } } },
    { upsert: true, new: true }
  );
  if (!cart.items.find(ci => ci.item.toString() === itemId)) {
    // Item already existed; increment instead
    const updated = await Cart.findOneAndUpdate(
      { user: req.user.id, "items.item": itemId },
      { $inc: { "items.$.qty": qty } },
      { new: true }
    ).populate("items.item");
    return res.json(updated);
  }
  const populated = await Cart.findById(cart._id).populate("items.item");
  res.json(populated);
});

// Remove / decrement item
router.post("/remove", authRequired, async (req, res) => {
  const { itemId, qty = 1 } = req.body;
  const cart = await Cart.findOne({ user: req.user.id });
  if (!cart) return res.json({ items: [] });
  const entry = cart.items.find(i => i.item.toString() === itemId);
  if (!entry) return res.json(cart);
  if (entry.qty <= qty) {
    cart.items = cart.items.filter(i => i.item.toString() != itemId);
  } else {
    entry.qty -= qty;
  }
  await cart.save();
  const populated = await Cart.findById(cart._id).populate("items.item");
  res.json(populated);
});

export default router;
