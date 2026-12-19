import express from "express";
import Product from "../models/Product.js";
import requireAuth from "../middleware/auth.js";

const router = express.Router();

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toList(value) {
  if (Array.isArray(value))
    return value.map((v) => String(v).trim()).filter(Boolean);
  if (typeof value === "string")
    return value
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
  return [];
}

function buildPayload(body) {
  const payload = {
    name: String(body.name || "").trim(),
    category: String(body.category || "").trim(),
    categorySlug: String(body.categorySlug || slugify(body.category) || "")
      .trim()
      .toLowerCase(),
    price: Number(body.price) || 0,
    compareAt: Number(body.compareAt) || 0,
    pricePrefix: String(body.pricePrefix || "").trim(),
    image: String(body.image || "").trim(),
    description: String(body.description || "").trim(),
    sizes: toList(body.sizes),
    variants: toList(body.variants),
  };
  if (body.rating !== undefined && body.rating !== "")
    payload.rating = Number(body.rating) || 4.9;
  if (body.order !== undefined && body.order !== "")
    payload.order = Number(body.order) || 0;
  if (payload.sizes.length === 0) payload.sizes = ["Standard"];
  return payload;
}

// PUBLIC: list all products (ordered)
router.get("/", async (_req, res) => {
  try {
    const products = await Product.find()
      .sort({ order: 1, createdAt: 1 })
      .lean();
    res.json(products.map((p) => ({ ...p, id: String(p._id) })));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUBLIC: single product by slug or id
router.get("/:slug", async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).lean();
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.json({ ...product, id: String(product._id) });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// ADMIN: create
router.post("/", requireAuth, async (req, res) => {
  try {
    const payload = buildPayload(req.body || {});
    if (!payload.name)
      return res.status(400).json({ message: "Product name is required" });
    if (!payload.slug) payload.slug = slugify(payload.name);

    const exists = await Product.findOne({ slug: payload.slug });
    if (exists)
      return res
        .status(409)
        .json({ message: "A product with this slug already exists" });

    if (payload.order === 0 || payload.order === undefined) {
      const count = await Product.countDocuments();
      payload.order = count;
    }

    const product = await Product.create(payload);
    return res
      .status(201)
      .json({ ...product.toObject(), id: String(product._id) });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// ADMIN: update
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const existing = await Product.findById(req.params.id);
    if (!existing)
      return res.status(404).json({ message: "Product not found" });

    const payload = buildPayload({
      ...existing.toObject(),
      ...(req.body || {}),
    });
    if (req.body?.slug) payload.slug = slugify(req.body.slug);
    else if (req.body?.name) payload.slug = slugify(req.body.name);

    if (!payload.slug) payload.slug = slugify(payload.name);
    const clash = await Product.findOne({
      slug: payload.slug,
      _id: { $ne: existing._id },
    });
    if (clash)
      return res
        .status(409)
        .json({ message: "A product with this slug already exists" });

    const updated = await Product.findByIdAndUpdate(existing._id, payload, {
      new: true,
    });
    return res.json({ ...updated.toObject(), id: String(updated._id) });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// ADMIN: delete
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });
    return res.json({ message: "Product deleted", id: req.params.id });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
