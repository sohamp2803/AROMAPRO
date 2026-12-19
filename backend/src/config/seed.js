import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import Product from "../models/Product.js";
import Content from "../models/Content.js";

const DEFAULT_ADMIN = {
  email: process.env.ADMIN_EMAIL || "admin@aromapro.com",
  password: process.env.ADMIN_PASSWORD || "admin123",
  name: "AromaPro Admin",
};

export const DEFAULT_CONTENT = {
  brandName: "AROMAPRO",
  announcementBar: [
    "FREE EXPRESS SHIPPING ON ORDERS OVER $150",
    "NEW DROP: WATERLESS COLD-AIR DIFFUSERS",
    "BUY ANY 2 FRAGRANCE OILS & SAVE 15%",
    "AUSTRALIA-WIDE DISPATCH FROM MELBOURNE",
  ],
  hero: {
    title: "Luxury Hotel Scents.",
    titleLine2: "Your Space.",
    subtitle:
      "Transform your home or business with premium waterless scent diffusers and luxury hotel-inspired fragrance oils.",
    slides: [
      { src: "/hero-aromapro-light.jpeg", alt: "AromaPro diffuser and fragrance oils in a warm, light setting" },
      { src: "/hero-aromapro-dark.jpeg", alt: "AromaPro diffuser and fragrance oils in a dramatic dark setting" },
      { src: "/hero-aromapro-neutral.jpeg", alt: "AromaPro diffuser and fragrance oils in a neutral setting" },
    ],
    primaryCta: { label: "Shop Diffusers", to: "/diffusers" },
    secondaryCta: { label: "Explore Fragrances", to: "/fragrance-oils" },
  },
  navLinks: [
    { label: "Home", to: "/" },
    { label: "Collection", to: "/shop", dropdown: true },
    { label: "About Us", to: "/about" },
    { label: "Scent Stories", to: "/scent-stories" },
    { label: "Wholesale", to: "/wholesale" },
  ],
  collectionLinks: [
    { label: "Shop All", to: "/shop" },
    { label: "Luxury Cold Air Diffusers", to: "/diffusers" },
    { label: "Luxury Fragrance Oils", to: "/fragrance-oils" },
    { label: "Luxury Hotel-Inspired Fragrances", to: "/shop" },
  ],
  categoryCards: [
    { title: "New Drops", tag: "Latest Releases", to: "/new-drops", image: "https://aromapro.com.au/cdn/shop/files/pro-shot-474a5ff1-323b-4f94-8d8c-683ada8ff8d2_900x.jpg?v=1770082581", alt: "AromaPro newest drops" },
    { title: "Home Diffusers", tag: "Cold-Air Tech", to: "/diffusers", image: "https://aromapro.com.au/cdn/shop/files/X100pro_800x.jpg?v=1764409255", alt: "AromaPro X100Pro home diffuser" },
    { title: "Portable Edit", tag: "Mini-Pro", to: "/products/mini-pro", image: "https://aromapro.com.au/cdn/shop/files/Untitled_design_2_1200x.png?v=1769757666", alt: "AromaPro portable Mini-Pro diffuser" },
    { title: "Car Scenting", tag: "Car-Pro", to: "/products/car-pro", image: "https://aromapro.com.au/cdn/shop/files/Capro_800x.jpg?v=1770120816", alt: "AromaPro Car-Pro diffuser" },
    { title: "Fragrance Oils", tag: "Pure Blends", to: "/fragrance-oils", image: "https://aromapro.com.au/cdn/shop/files/pro-shot-82f57e2e-0824-4c8f-873d-6f5f9cfe4636.jpg?v=1770024817", alt: "AromaPro Amber Royale fragrance oil" },
    { title: "Sample Kits", tag: "Try At Home", to: "/products/oils-sample-kit", image: "https://aromapro.com.au/cdn/shop/files/pro-shot-022c8d36-f38f-475a-bc12-b9cd6d29e1e5.jpg?height=900&v=1770023966", alt: "AromaPro fragrance oil discovery kit" },
    { title: "Commercial", tag: "Hotels & Retail", to: "/commercial", image: "https://aromapro.com.au/cdn/shop/files/A300-Photoroom_800x.jpg?v=1770727185", alt: "AromaPro A300 commercial diffuser" },
    { title: "HVAC Systems", tag: "Large Spaces", to: "/products/hc5000", image: "https://aromapro.com.au/cdn/shop/files/b38a42ee-555d-49ec-9dc3-cec8472f8571_1_1325bf93-7054-43e7-9c49-9393a79a444c_800x.png?v=1747821775", alt: "AromaPro HC5000 HVAC diffuser" },
  ],
  trustItems: [
    { icon: "sparkles", title: "Waterless Cold-Air", desc: "Pure micro-mist diffusion" },
    { icon: "truck", title: "Express Dispatch", desc: "Fast Australia-wide shipping" },
    { icon: "shield", title: "Australian Support", desc: "Dedicated Melbourne team" },
    { icon: "refresh", title: "Easy Returns", desc: "30-day peace of mind" },
  ],
  testimonials: [
    { quote: "The scent is beautifully subtle and lasts all day. It has completely changed the feeling of our living room.", name: "Sophie M.", location: "Sydney" },
    { quote: "We installed AromaPro in our boutique hotel lobby and guests immediately started asking what the fragrance was.", name: "Daniel R.", location: "Melbourne" },
    { quote: "Clean, easy to use and genuinely premium. The Mini-Pro is now part of my daily work routine.", name: "Amelia K.", location: "Brisbane" },
  ],
  diffuserOptions: [
    { name: "Aura Mini", coverage: "Up to 1,200 sq. ft.", use: "Bedroom & Flat", price: "$179.00 AUD", slug: "mini-pro", image: "https://aromapro.com.au/cdn/shop/files/Untitled_design_2_1200x.png?v=1769757666" },
    { name: "X100Pro", coverage: "Up to 2,000 sq. ft.", use: "Living Room & Studio", price: "$120.00 AUD", slug: "x100pro", image: "https://aromapro.com.au/cdn/shop/files/X100pro_800x.jpg?v=1764409255" },
    { name: "X60", coverage: "Up to 800 sq. ft.", use: "Bedroom & Office", price: "$95.00 AUD", slug: "x60", image: "https://aromapro.com.au/cdn/shop/files/X60_BLACK_800x.jpg?v=1764409477" },
    { name: "A300", coverage: "Up to 3,000 sq. ft.", use: "Retail & Hospitality", price: "$199.00 AUD", slug: "a300", image: "https://aromapro.com.au/cdn/shop/files/A300-Photoroom_800x.jpg?v=1770727185" },
  ],
  footer: {
    tagline:
      "Waterless cold-air scenting engineered for modern homes, studios, and commercial spaces across Australia.",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Facebook", href: "https://facebook.com" },
      { label: "YouTube", href: "https://youtube.com" },
    ],
    copyright: "AromaPro Australia. All rights reserved.",
    footnote: "Prices in AUD · Waterless Cold-Air Scenting",
  },
  categories: [
    { name: "Fragrance oils", slug: "fragrance-oils" },
    { name: "Diffusers", slug: "diffusers" },
    { name: "Commercial scenting", slug: "commercial-scenting" },
  ],
};

const DEFAULT_PRODUCTS = [
  { name: "Oils Sample Kit", slug: "oils-sample-kit", category: "Fragrance oils", categorySlug: "fragrance-oils", price: 45, compareAt: 60, image: "https://aromapro.com.au/cdn/shop/files/pro-shot-474a5ff1-323b-4f94-8d8c-683ada8ff8d2_900x.jpg?v=1770082581", description: "Explore a considered selection of AromaPro fragrance oils.", sizes: ["Standard"], variants: ["Discovery Set"] },
  { name: "Mini-Pro", slug: "mini-pro", category: "Diffusers", categorySlug: "diffusers", price: 250, compareAt: 299, image: "https://aromapro.com.au/cdn/shop/files/Untitled_design_2_1200x.png?v=1769757666", description: "Portable, rechargeable scenting with waterless cold-air diffusion.", sizes: ["Standard"], variants: ["Black", "Silver"] },
  { name: "X60", slug: "x60", category: "Diffusers", categorySlug: "diffusers", price: 95, compareAt: 110, image: "https://aromapro.com.au/cdn/shop/files/X60_BLACK_800x.jpg?v=1764409477", description: "A refined diffuser for bringing fragrance into your space.", sizes: ["Standard"], variants: ["Black", "Silver"] },
  { name: "X100Pro", slug: "x100pro", category: "Diffusers", categorySlug: "diffusers", price: 120, compareAt: 140, image: "https://aromapro.com.au/cdn/shop/files/X100pro_800x.jpg?v=1764409255", description: "A refined diffuser for bringing fragrance into your space.", sizes: ["Standard"], variants: ["Black", "Silver"] },
  { name: "Car-Pro", slug: "car-pro", category: "Diffusers", categorySlug: "diffusers", price: 99, compareAt: 125, image: "https://aromapro.com.au/cdn/shop/files/Capro_800x.jpg?v=1770120816", description: "Bring AromaPro fragrance along for the journey.", sizes: ["Standard"], variants: ["Black", "Silver", "Gold"] },
  { name: "Shangri-Aura", slug: "shangri-aura", category: "Fragrance oils", categorySlug: "fragrance-oils", price: 85, compareAt: 110, pricePrefix: "From", image: "https://aromapro.com.au/cdn/shop/files/IMG-9915.png?v=1769954097", description: "A signature AromaPro fragrance oil.", sizes: ["Standard"], variants: ["120ml", "500ml"] },
  { name: "Regal Essence", slug: "regal-essence", category: "Fragrance oils", categorySlug: "fragrance-oils", price: 85, compareAt: 110, pricePrefix: "From", image: "https://aromapro.com.au/cdn/shop/files/pro-shot-022c8d36-f38f-475a-bc12-b9cd6d29e1e5.jpg?height=900&v=1770023966", description: "A signature AromaPro fragrance oil.", sizes: ["Standard"], variants: ["120ml", "500ml"] },
  { name: "W Essence 22", slug: "w-essence-22", category: "Fragrance oils", categorySlug: "fragrance-oils", price: 85, compareAt: 110, pricePrefix: "From", image: "https://aromapro.com.au/cdn/shop/files/pro-shot-99494dca-e4b0-4ae5-b515-368c61d8c506.jpg?v=1770035773", description: "A signature AromaPro fragrance oil.", sizes: ["Standard"], variants: ["120ml", "500ml"] },
  { name: "Regency Mist", slug: "regency-mist", category: "Fragrance oils", categorySlug: "fragrance-oils", price: 85, compareAt: 110, pricePrefix: "From", image: "https://aromapro.com.au/cdn/shop/files/pro-shot-9964d2a9-d72c-455d-997a-41f165e0eed9.jpg?v=1770023697", description: "A signature AromaPro fragrance oil.", sizes: ["Standard"], variants: ["120ml", "500ml"] },
  { name: "A300", slug: "a300", category: "Commercial scenting", categorySlug: "commercial-scenting", price: 199, compareAt: 249, image: "https://aromapro.com.au/cdn/shop/files/A300-Photoroom_800x.jpg?v=1770727185", description: "AromaPro scenting for commercial spaces.", sizes: ["Standard"], variants: ["Black", "Silver"] },
  { name: "HC5000", slug: "hc5000", category: "Commercial scenting", categorySlug: "commercial-scenting", price: 575, compareAt: 700, image: "https://aromapro.com.au/cdn/shop/files/b38a42ee-555d-49ec-9dc3-cec8472f8571_1_1325bf93-7054-43e7-9c49-9393a79a444c_800x.png?v=1747821775", description: "AromaPro scenting for commercial spaces.", sizes: ["Standard"], variants: ["Black", "Silver"] },
  { name: "Prestige Aura", slug: "prestige-aura", category: "Fragrance oils", categorySlug: "fragrance-oils", price: 85, compareAt: 110, pricePrefix: "From", image: "https://aromapro.com.au/cdn/shop/files/pro-shot-ddee7f06-88b3-47ac-80f1-f8da0dbd7cc9.jpg?height=900&v=1770004544", description: "A signature AromaPro fragrance oil.", sizes: ["Standard"] },
  { name: "Hermonade", slug: "hermonade", category: "Fragrance oils", categorySlug: "fragrance-oils", price: 85, compareAt: 110, pricePrefix: "From", image: "https://aromapro.com.au/cdn/shop/files/HermonadeInspiredByHermes120ml.jpg?v=1770808673", description: "A signature AromaPro fragrance oil.", sizes: ["Standard"] },
  { name: "Urban Oasis", slug: "urban-oasis", category: "Fragrance oils", categorySlug: "fragrance-oils", price: 85, compareAt: 110, pricePrefix: "From", image: "https://aromapro.com.au/cdn/shop/files/pro-shot-b503aad9-9e87-4f02-896e-91fff9cbbbb0.jpg?height=900&v=1770004267", description: "A signature AromaPro fragrance oil.", sizes: ["Standard"] },
  { name: "Amber Royale", slug: "amber-royale", category: "Fragrance oils", categorySlug: "fragrance-oils", price: 85, compareAt: 110, pricePrefix: "From", image: "https://aromapro.com.au/cdn/shop/files/pro-shot-82f57e2e-0824-4c8f-873d-6f5f9cfe4636.jpg?v=1770024817", description: "A signature AromaPro fragrance oil.", sizes: ["Standard"] },
];

export async function seed() {
  try {
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const passwordHash = await bcrypt.hash(DEFAULT_ADMIN.password, 10);
      await Admin.create({ email: DEFAULT_ADMIN.email, passwordHash, name: DEFAULT_ADMIN.name });
      console.log(`[seed] Default admin created: ${DEFAULT_ADMIN.email} / ${DEFAULT_ADMIN.password}`);
    }

    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(DEFAULT_PRODUCTS.map((p, index) => ({ ...p, order: index })));
      console.log(`[seed] Inserted ${DEFAULT_PRODUCTS.length} default products`);
    }

    const contentCount = await Content.countDocuments();
    if (contentCount === 0) {
      await Content.create({ key: "site", data: DEFAULT_CONTENT });
      console.log("[seed] Default site content created");
    }
  } catch (error) {
    console.error("[seed] error:", error.message);
  }
}
