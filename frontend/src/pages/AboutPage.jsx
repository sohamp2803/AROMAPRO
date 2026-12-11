import { Link } from 'react-router'
import {
  ArrowRight,
  Building2,
  Droplets,
  ShieldCheck,
  Sparkles,
  Truck,
  Wind,
} from 'lucide-react'
import { images } from '../data/products.js'

const pillars = [
  {
    icon: Wind,
    title: 'Waterless Cold-Air',
    description:
      'Micro-mist atomisation disperses pure fragrance oils without heat or water, preserving every top, heart, and base note.',
  },
  {
    icon: Droplets,
    title: 'Hotel-Inspired Oils',
    description:
      'Signature blends crafted for long-lasting clarity—from crisp citrus and white tea to deep amber, oud, and sandalwood.',
  },
  {
    icon: Truck,
    title: 'Melbourne Dispatched',
    description:
      'Express Australia-wide shipping from our Melbourne studio, with local support and 30-day peace of mind.',
  },
  {
    icon: ShieldCheck,
    title: 'Home To HVAC Scale',
    description:
      'From the cordless Mini-Pro and Car-Pro to the HC5000 commercial HVAC system, every unit is built for effortless daily use.',
  },
]

const processSteps = [
  {
    step: '01',
    title: 'No Heat. No Water.',
    description:
      'Traditional ultrasonic diffusers dilute oils in water and leave damp residue. Cold-air nebulisation turns pure oil directly into a dry, ultra-fine mist.',
  },
  {
    step: '02',
    title: 'Even, Lingering Coverage',
    description:
      'Micro-droplets stay suspended longer in the air, delivering a balanced, consistent scent profile across rooms, lobbies, and open-plan spaces.',
  },
  {
    step: '03',
    title: 'Set & Forget Control',
    description:
      'Adjust intensity and operating schedules to match your routine—whether you are winding down at home or welcoming guests all day.',
  },
]

const spaces = [
  {
    tag: 'Residential',
    title: 'Modern Homes & Apartments',
    description:
      'Refined, minimalist hardware like the X60, X100Pro, and portable Mini-Pro designed to blend into contemporary interiors.',
    image: images.miniPro,
    alt: 'AromaPro Mini-Pro diffuser for modern homes',
    to: '/diffusers',
    cta: 'Shop Home Diffusers',
  },
  {
    tag: 'Signature Blends',
    title: 'Curated Fragrance Oils',
    description:
      'Explore Shangri-Aura, Amber Royale, Regal Essence, and more—or start with our Oils Sample Kit to discover your favourite.',
    image: images.sampleKit,
    alt: 'AromaPro Oils Sample Kit',
    to: '/fragrance-oils',
    cta: 'Explore Fragrance Oils',
  },
]

function AboutPage() {
  return (
    <main className="min-h-[65vh] bg-white text-black">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-black px-4 py-16 text-white sm:px-8 sm:py-24 lg:px-12">
        <img
          alt="AromaPro luxury scented hotel lobby"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
          src={images.hero}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/65 to-black/30"
        />

        <div className="mx-auto max-w-360">
          <span className="inline-flex items-center gap-2 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
            <Sparkles size={12} />
            About AromaPro
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Architecture For Atmosphere.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-200 sm:text-base">
            AromaPro brings five-star hotel scenting to Australian homes, studios, and commercial spaces through waterless cold-air diffusion.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
              to="/shop"
            >
              Shop The Collection <ArrowRight size={15} />
            </Link>
            <Link
              className="inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white/10"
              to="/contact"
            >
              Speak With Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="mx-auto max-w-360 px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
              Our Story
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-[1.02] tracking-[-0.03em] text-black sm:text-5xl">
              Pure Scent, Without The Compromise.
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-neutral-600 sm:text-base">
            <p>
              Every memorable space has a signature atmosphere. Yet most home fragrance options force a trade-off—candles burn unevenly, sprays fade in minutes, and water-based diffusers dilute delicate oils before they ever reach the room.
            </p>
            <p>
              We founded AromaPro in Australia to make commercial-grade cold-air diffusion effortless for everyday living and modern business. Dispatched from Melbourne, our hardware and pure fragrance oils are engineered to deliver clean, consistent scenting from compact bedrooms to full-scale hospitality venues.
            </p>
          </div>
        </div>
      </section>

      {/* PILLARS GRID */}
      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-360 grid-cols-1 divide-y divide-neutral-200 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {pillars.map((item) => {
            const Icon = item.icon
            return (
              <div className="p-6 sm:p-8" key={item.title}>
                <div className="flex h-11 w-11 items-center justify-center bg-black text-white">
                  <Icon size={18} strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-[-0.02em] text-black">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-neutral-600">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-360 px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
              The Technology
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
              How Cold-Air Diffusion Works
            </h2>
          </div>
          <Link
            className="text-xs font-bold uppercase tracking-[0.14em] text-black underline underline-offset-4 hover:text-neutral-600"
            to="/diffusers"
          >
            View All Diffusers
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {processSteps.map((item) => (
            <div
              className="border border-neutral-200 bg-white p-6 sm:p-8"
              key={item.step}
            >
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-black">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SPACES & COLLECTION CARDS */}
      <section className="mx-auto grid max-w-360 gap-4 px-4 pb-14 sm:grid-cols-2 sm:px-8 lg:px-12 lg:pb-20">
        {spaces.map((space) => (
          <div
            className="group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden bg-neutral-900 p-6 text-white sm:min-h-[440px] sm:p-8"
            key={space.title}
          >
            <img
              alt={space.alt}
              className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
              src={space.image}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
            />
            <span className="w-fit bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-black">
              {space.tag}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] sm:text-4xl">
              {space.title}
            </h2>
            <p className="mt-2 max-w-md text-sm text-neutral-200">
              {space.description}
            </p>
            <Link
              className="mt-5 inline-flex w-fit items-center gap-2 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
              to={space.to}
            >
              {space.cta} <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </section>

      {/* COMMERCIAL & CONTACT CTA */}
      <section className="bg-black px-4 py-16 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-360 flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
              <Building2 size={12} />
              Commercial &amp; Trade
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.03em] sm:text-4xl">
              Scenting Your Business Or Studio?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-neutral-300">
              Discover our commercial A300 and HC5000 HVAC systems, or book a tailored scent consultation with our Melbourne team.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
              to="/commercial"
            >
              Commercial Systems <ArrowRight size={15} />
            </Link>
            <Link
              className="inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white/10"
              to="/contact"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
