import express from "express";
import Content from "../models/Content.js";
import requireAuth from "../middleware/auth.js";

const router = express.Router();

// PUBLIC: get site content
router.get("/:key", async (req, res) => {
  try {
    const doc = await Content.findOne({ key: req.params.key }).lean();
    if (!doc) return res.json({ key: req.params.key, data: null });
    return res.json({ key: doc.key, data: doc.data, updatedAt: doc.updatedAt });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// ADMIN: update whole site content
router.put("/:key", requireAuth, async (req, res) => {
  try {
    const data = req.body?.data ?? req.body;
    if (!data || typeof data !== "object") {
      return res.status(400).json({ message: "Content data is required" });
    }

    const doc = await Content.findOneAndUpdate(
      { key: req.params.key },
      { key: req.params.key, data },
      { new: true, upsert: true, runValidators: true },
    );

    return res.json({ key: doc.key, data: doc.data, updatedAt: doc.updatedAt });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

export default router;
