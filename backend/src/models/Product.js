import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: { type: String, required: true, trim: true },
    categorySlug: { type: String, required: true, lowercase: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    compareAt: { type: Number, default: 0, min: 0 },
    pricePrefix: { type: String, default: "" },
    image: { type: String, default: "" },
    description: { type: String, default: "" },
    sizes: { type: [String], default: ["Standard"] },
    variants: { type: [String], default: [] },
    rating: { type: Number, default: 4.9 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("Product", productSchema);
