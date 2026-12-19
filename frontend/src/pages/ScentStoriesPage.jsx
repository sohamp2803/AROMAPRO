import { useState } from "react";
import { Link } from "react-router";
import { ArrowDown, ArrowRight, X } from "lucide-react";
import { images } from "../data/products.js";

const filterTags = [
  "All Stories",
  "aromapro",
  "fragrance oil",
  "Lavender fragrance oil",
  "Lavender fragrance oil 120ml",
  "Lavender fragrance oil 500ml",
  "fragrance oils",
  "oil diffuser",
  "waterless diffuser",
  "waterless oil diffuser",
  "fragrance oil diffuser",
  "natural fragrance oil",
  "diamond fragrance oil",
  "Aromatherapy oil diffusers",
  "oil diffusers",
  "natural fragrance oils",
  "smart oil diffusers",
];

const stories = [
  {
    id: "waterless-oil-diffuser-future",
    badge: "AROMAPRO",
    date: "DEC 09, 2026",
    readTime: "4 MIN READ",
    title: "Why a Waterless Oil Diffuser Is The Future Of Aromatherapy",
    excerpt:
      "Aromatherapy has existed for centuries, but the devices with which we take in fragrance oils are changing all the time. Discover why...",
    image: images.miniPro,
    alt: "AromaPro waterless cold-air oil diffuser",
    tags: [
      "aromapro",
      "waterless diffuser",
      "waterless oil diffuser",
      "oil diffuser",
      "smart oil diffusers",
    ],
    body: [
      "Traditional ultrasonic diffusers rely on water and heat, which dilute delicate fragrance oils and leave damp mist on nearby surfaces. Cold-air nebulisation atomises pure oil directly into ultra-fine micro-droplets.",
      "Because there is no water reservoir to refill daily and no heat to alter top or heart notes, every blend smells crisp, balanced, and true to its original composition from the first hour to the last.",
    ],
    ctaLabel: "Explore Waterless Diffusers",
    ctaTo: "/diffusers",
  },
  {
    id: "enhance-space-premium-scented-oils",
    badge: "AROMAPRO",
    date: "DEC 09, 2026",
    readTime: "6 MIN READ",
    title: "Enhance Your Space with Premium Scented Fragrance Oils",
    excerpt:
      "Creating a peaceful and revitalizing environment at work or home has become crucial for general well-being in today's fast-paced world...",
    image: images.sampleKit,
    alt: "AromaPro premium scented fragrance oils",
    tags: [
      "aromapro",
      "fragrance oil",
      "fragrance oils",
      "natural fragrance oil",
    ],
    body: [
      "Scent shapes how a room feels before a single word is spoken. Layered botanical, citrus, and woody accords help anchor morning focus in home offices and create an inviting calm in living areas.",
      "Starting with a curated discovery kit allows you to test how each fragrance evolves across different times of day and room sizes.",
    ],
    ctaLabel: "Shop Fragrance Oils",
    ctaTo: "/fragrance-oils",
  },
  {
    id: "pure-aroma-oils-sleep-stress-relief",
    badge: "AROMAPRO",
    date: "DEC 09, 2026",
    readTime: "4 MIN READ",
    title:
      "Why Pure Aroma Oils Are the Secret to Better Sleep and Stress Relief",
    excerpt:
      "These days, it is just so easy to be wired, stressed out, and never find a moment's peace after a long day. Discover how pure aroma...",
    image: images.amberRoyale,
    alt: "Pure aroma oils for sleep and relaxation",
    tags: [
      "aromapro",
      "Lavender fragrance oil",
      "Lavender fragrance oil 120ml",
      "Lavender fragrance oil 500ml",
      "natural fragrance oils",
    ],
    body: [
      "An evening wind-down ritual works best when your environment cues your senses to slow down. Soft lavender, white tea, and warm cedarwood notes help transition your space from workday energy to restful calm.",
      "With programmable cold-air scheduling, you can set a gentle 30-minute evening cycle before bed—completely hands-free and residue-free.",
    ],
    ctaLabel: "Discover Sample Kits",
    ctaTo: "/products/oils-sample-kit",
  },
  {
    id: "shangri-la-fragrance-oil-serene-oasis",
    badge: "AROMAPRO",
    date: "DEC 09, 2026",
    readTime: "4 MIN READ",
    title: "Shangri La Fragrance Oil: Transform Your Home into a Serene Oasis",
    excerpt:
      "Establishing a tranquil haven at home has become more than just a luxury in today's hectic world—it is now a need. Discover how Shangri...",
    image: images.shangri,
    alt: "Shangri-Aura hotel-inspired fragrance oil",
    tags: ["aromapro", "fragrance oil", "fragrance oils"],
    body: [
      "Inspired by iconic five-star sanctuaries, Shangri-Aura pairs bright bergamot and delicate florals with grounding sandalwood and warm musk.",
      "Diffused through a cold-air system, a single bottle delivers weeks of subtle, hotel-grade luxury across open-plan living rooms and entryways.",
    ],
    ctaLabel: "View Shangri-Aura",
    ctaTo: "/products/shangri-aura",
  },
  {
    id: "electric-vs-traditional-diffusers",
    badge: "AROMAPRO",
    date: "DEC 09, 2026",
    readTime: "4 MIN READ",
    title:
      "Electric Aroma Diffuser vs. Traditional Diffusers: Which One is Better?",
    excerpt:
      "Diffusers are essential for distributing calming aromas throughout your home in the field of aromatherapy. Explore the benefits and...",
    image: images.x100pro,
    alt: "AromaPro X100Pro electric cold-air diffuser",
    tags: [
      "aromapro",
      "oil diffuser",
      "oil diffusers",
      "smart oil diffusers",
      "fragrance oil diffuser",
    ],
    body: [
      "Reed diffusers and candles offer passive scenting near a single corner, whereas electric cold-air diffusers actively circulate micro-mist across entire rooms with adjustable intensity.",
      "Models like the X60 and X100Pro let you fine-tune scent output and operating hours so your fragrance never feels overpowering or fades mid-afternoon.",
    ],
    ctaLabel: "Compare Diffusers",
    ctaTo: "/diffusers",
  },
  {
    id: "diamond-fragrance-oil-beginners-guide",
    badge: "AROMAPRO",
    date: "DEC 09, 2026",
    readTime: "4 MIN READ",
    title:
      "What is Diamond Fragrance Oil? A Beginner's Guide to Luxurious Scents",
    excerpt:
      "The right scent can make all the difference if you enjoy making your house or place of business feel serene, opulent, and welcoming...",
    image: images.regal,
    alt: "Luxury hotel-inspired fragrance oil bottle",
    tags: [
      "aromapro",
      "diamond fragrance oil",
      "fragrance oil",
      "fragrance oils",
    ],
    body: [
      "High-grade fragrance oils are formulated specifically for waterless nebulisation—free from heavy carrier residues that clog nozzles or dull delicate top notes.",
      "Whether you prefer crisp citrus, clean linen, or rich amber-oud accords, choosing pure concentrated oils ensures long-lasting clarity.",
    ],
    ctaLabel: "Browse Signature Oils",
    ctaTo: "/fragrance-oils",
  },
  {
    id: "aromatherapy-oil-diffuser-101",
    badge: "AROMAPRO",
    date: "DEC 09, 2026",
    readTime: "5 MIN READ",
    title: "Aromatherapy Oil Diffuser 101: Everything Beginners Need to Know",
    excerpt:
      "Everything you need to know about choosing, placing, and enjoying an aromatherapy oil diffuser for effortless daily scenting...",
    image: images.prestige,
    alt: "Aromatherapy oil diffuser setup guide",
    tags: [
      "aromapro",
      "Aromatherapy oil diffusers",
      "oil diffuser",
      "oil diffusers",
    ],
    body: [
      "Start by matching your diffuser capacity to your room footprint: compact rechargeable units like the Mini-Pro suit bedrooms and studies, while the X100Pro handles open-plan living spaces.",
      "Place your unit near natural airflow—not directly beside an open window—and run shorter intervals at medium intensity for the cleanest scent trail.",
    ],
    ctaLabel: "Shop Mini-Pro",
    ctaTo: "/products/mini-pro",
  },
  {
    id: "top-10-uses-natural-fragrance-oils",
    badge: "AROMAPRO",
    date: "DEC 09, 2026",
    readTime: "5 MIN READ",
    title: "Top 10 Uses of Natural Fragrance Oils for Home and Body",
    excerpt:
      "From morning focus rituals to evening wind-down routines, explore versatile ways to elevate everyday spaces with pure fragrance oils...",
    image: images.urban,
    alt: "Natural fragrance oil bottles",
    tags: [
      "aromapro",
      "natural fragrance oil",
      "natural fragrance oils",
      "fragrance oils",
    ],
    body: [
      "Beyond whole-room diffusion, signature oils help refresh entryways before guests arrive, define work-from-home zones, and bring spa-like calm to bathrooms and dressing rooms.",
      "Keeping two or three contrasting profiles—one bright citrus, one herbal floral, one warm wood—lets you shift the mood of your home effortlessly.",
    ],
    ctaLabel: "Explore All Products",
    ctaTo: "/shop",
  },
  {
    id: "commercial-scenting-architecture-rituals",
    badge: "AROMAPRO",
    date: "DEC 09, 2026",
    readTime: "5 MIN READ",
    title: "Designing Memorable Guest Arrivals with Cold-Air HVAC Scenting",
    excerpt:
      "How boutique hotels, flagship retail stores, and wellness studios use architectural scenting to build lasting brand recall...",
    image: images.hero,
    alt: "Commercial hotel lobby cold-air scenting",
    tags: ["aromapro", "smart oil diffusers", "waterless oil diffuser"],
    body: [
      "Hospitality leaders know that scent memory outlasts visual impressions. Integrating HVAC-connected systems like the HC5000 ensures every guest experiences the exact same signature welcome.",
      "Consistent, residue-free diffusion keeps lobbies, corridors, and private suites effortlessly balanced all day.",
    ],
    ctaLabel: "Commercial Systems",
    ctaTo: "/commercial",
  },
];

function ScentStoriesPage() {
  const [activeTag, setActiveTag] = useState("All Stories");
  const [selectedStory, setSelectedStory] = useState(null);

  const filteredStories =
    activeTag === "All Stories"
      ? stories
      : stories.filter((story) =>
          story.tags.some(
            (tag) => tag.toLowerCase() === activeTag.toLowerCase(),
          ),
        );

  return (
    <main className="min-h-[65vh] bg-white text-black">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-black px-4 py-16 text-white sm:px-8 sm:py-24 lg:px-12">
        <img
          alt="AromaPro editorial scent stories"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
          src={images.hero}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/95 via-black/75 to-black/40"
        />

        <div className="mx-auto max-w-360">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400"
          >
            <Link className="transition hover:text-white" to="/">
              Home
            </Link>
            <span className="mx-2 text-neutral-600">/</span>
            <span className="text-white">Scent Stories</span>
          </nav>

          <span className="mt-5 inline-flex items-center bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
            Scent Stories // Editorial
          </span>

          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            The Art of Atmospheric Living.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-200 sm:text-base">
            Editorial stories on luxury hotel scenting, cold-air diffusion
            rituals, and the olfactory craft behind unforgettable interiors.
          </p>

          <a
            className="mt-8 inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-black"
            href="#stories-grid"
          >
            Explore Stories <ArrowDown size={14} />
          </a>
        </div>
      </section>

      {/* FILTER TAGS & STORIES GRID */}
      <section
        className="mx-auto max-w-360 px-4 py-10 sm:px-8 sm:py-14 lg:px-12"
        id="stories-grid"
      >
        <div className="mb-8 border-b border-neutral-200 pb-6">
          <div className="flex flex-wrap gap-2">
            {filterTags.map((tag) => {
              const isActive = activeTag === tag;
              return (
                <button
                  className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition ${
                    isActive
                      ? "border-black bg-black font-bold text-white"
                      : "border-neutral-200 bg-white text-neutral-700 hover:border-black hover:text-black"
                  }`}
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  type="button"
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">
            {filteredStories.length}{" "}
            {filteredStories.length === 1 ? "Story" : "Stories"}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStories.map((story) => (
            <article
              className="group flex flex-col overflow-hidden border border-neutral-200 bg-white transition hover:border-black"
              key={story.id}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <img
                  alt={story.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                  src={story.image}
                />
                <span className="absolute left-3 top-3 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-black">
                  {story.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                    {story.date} · {story.readTime}
                  </p>
                  <h2 className="mt-2.5 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-black">
                    {story.title}
                  </h2>
                  <p className="mt-2.5 text-xs leading-5 text-neutral-600 sm:text-sm sm:leading-6">
                    {story.excerpt}
                  </p>
                </div>

                <button
                  className="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-black underline-offset-4 transition hover:underline"
                  onClick={() => setSelectedStory(story)}
                  type="button"
                >
                  Read More <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* STORY READER MODAL */}
      {selectedStory && (
        <div
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedStory(null)}
          role="dialog"
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-neutral-200 bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-neutral-100">
              <img
                alt={selectedStory.alt}
                className="h-full w-full object-cover"
                src={selectedStory.image}
              />
              <button
                aria-label="Close story"
                className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center bg-white text-black transition hover:bg-neutral-200"
                onClick={() => setSelectedStory(null)}
                type="button"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                {selectedStory.badge} · {selectedStory.date} ·{" "}
                {selectedStory.readTime}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase leading-tight tracking-[-0.02em] text-black sm:text-3xl">
                {selectedStory.title}
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-7 text-neutral-700">
                {selectedStory.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-5">
                <Link
                  className="inline-flex items-center gap-2 bg-black px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
                  onClick={() => setSelectedStory(null)}
                  to={selectedStory.ctaTo}
                >
                  {selectedStory.ctaLabel} <ArrowRight size={14} />
                </Link>
                <button
                  className="cursor-pointer text-xs font-bold uppercase tracking-[0.14em] text-neutral-600 underline underline-offset-4 hover:text-black"
                  onClick={() => setSelectedStory(null)}
                  type="button"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default ScentStoriesPage;
