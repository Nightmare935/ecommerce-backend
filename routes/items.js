import express from "express";
import Item from "../models/Item.js";
import { authRequired } from "../middleware/auth.js";

const router = express.Router();

// CREATE (auth required)
router.post("/", authRequired, async (req, res) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Invalid item data", details: err.message });
  }
});

// READ all with filters
router.get("/", async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice, sort = "createdAt:desc" } = req.query;
    const filter = {};
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } }
      ];
    }
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    const [sortField, sortDir] = sort.split(":");
    const items = await Item.find(filter).sort({ [sortField]: sortDir === "asc" ? 1 : -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// READ one
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: "Bad id" });
  }
});

// UPDATE (auth required)
router.put("/:id", authRequired, async (req, res) => {
  try {
    const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Bad id or data" });
  }
});

// DELETE (auth required)
router.delete("/:id", authRequired, async (req, res) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: "Bad id" });
  }
});

export default router;
