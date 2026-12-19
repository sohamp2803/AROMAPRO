
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Truck,
  Wind,
} from 'lucide-react'

import FeaturedProducts from '../components/home/FeaturedProducts.jsx'
import HeroBanner from '../components/home/HeroBanner.jsx'
import RoomDiffusersSection from '../components/home/RoomDiffusersSection.jsx'
import SignatureScentsSplit from '../components/home/SignatureScentsSplit.jsx'
import { images } from '../data/products.js'
import { useSiteContent } from '../context/siteDataContext.js'

const defaultCategoryCards = [
  {
    title: 'New Drops',
    tag: 'Latest Releases',
    to: '/new-drops',
    image: images.sampleKit,
    alt: 'AromaPro newest drops',
  },
  {
    title: 'Home Diffusers',
    tag: 'Cold-Air Tech',
    to: '/diffusers',
    image: images.x100pro,
    alt: 'AromaPro X100Pro home diffuser',
  },
  {
    title: 'Portable Edit',
    tag: 'Mini-Pro',
    to: '/products/mini-pro',
    image: images.miniPro,
    alt: 'AromaPro portable Mini-Pro diffuser',
  },
  {
    title: 'Car Scenting',
    tag: 'Car-Pro',
    to: '/products/car-pro',
    image: images.carPro,
    alt: 'AromaPro Car-Pro diffuser',
  },
  {
    title: 'Fragrance Oils',
    tag: 'Pure Blends',
    to: '/fragrance-oils',
    image: images.amberRoyale,
    alt: 'AromaPro Amber Royale fragrance oil',
  },
  {
    title: 'Sample Kits',
    tag: 'Try At Home',
    to: '/products/oils-sample-kit',
    image: images.regal,
    alt: 'AromaPro fragrance oil discovery kit',
  },
  {
    title: 'Commercial',
    tag: 'Hotels & Retail',
    to: '/commercial',
    image: images.a300,
    alt: 'AromaPro A300 commercial diffuser',
  },
  {
    title: 'HVAC Systems',
    tag: 'Large Spaces',
    to: '/products/hc5000',
    image: images.hc5000,
    alt: 'AromaPro HC5000 HVAC diffuser',
  },
]

const defaultTrustItems = [
  {
    icon: Sparkles,
    title: 'Waterless Cold-Air',
    desc: 'Pure micro-mist diffusion',
  },
  {
    icon: Truck,
    title: 'Express Dispatch',
    desc: 'Fast Australia-wide shipping',
  },
  {
    icon: ShieldCheck,
    title: 'Australian Support',
    desc: 'Dedicated Melbourne team',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    desc: '30-day peace of mind',
  },
]

const scentingSteps = [
  {
    icon: Droplets,
    number: '01',
    title: 'Choose Your Oil',
    description:
      'Select from our curated collection of refined, long-lasting fragrance blends.',
  },
  {
    icon: Wind,
    number: '02',
    title: 'Set The Atmosphere',
    description:
      'Use cold-air diffusion to create a clean, consistent scent without heat or water.',
  },
  {
    icon: Timer,
    number: '03',
    title: 'Enjoy Every Moment',
    description:
      'Control intensity and scheduling to keep your space inviting from morning to night.',
  },
]

const defaultTestimonials = [
  {
    quote:
      'The scent is beautifully subtle and lasts all day. It has completely changed the feeling of our living room.',
    name: 'Sophie M.',
    location: 'Sydney',
  },
  {
    quote:
      'We installed AromaPro in our boutique hotel lobby and guests immediately started asking what the fragrance was.',
    name: 'Daniel R.',
    location: 'Melbourne',
  },
  {
    quote:
      'Clean, easy to use and genuinely premium. The Mini-Pro is now part of my daily work routine.',
    name: 'Amelia K.',
    location: 'Brisbane',
  },
]

const defaultDiffuserOptions = [
  {
    name: 'Aura Mini',
    coverage: 'Up to 1,200 sq. ft.',
    use: 'Bedroom & Flat',
    price: '$179.00 AUD',
    slug: 'mini-pro',
    image: images.miniPro,
  },
  {
    name: 'X100Pro',
    coverage: 'Up to 2,000 sq. ft.',
    use: 'Living Room & Studio',
    price: '$120.00 AUD',
    slug: 'x100pro',
    image: images.x100pro,
  },
  {
    name: 'X60',
    coverage: 'Up to 800 sq. ft.',
    use: 'Bedroom & Office',
    price: '$95.00 AUD',
    slug: 'x60',
    image: images.x60,
  },
  {
    name: 'A300',
    coverage: 'Up to 3,000 sq. ft.',
    use: 'Retail & Hospitality',
    price: '$199.00 AUD',
    slug: 'a300',
    image: images.a300,
  },
]

const trustIcons = {
  sparkles: Sparkles,
  truck: Truck,
  shield: ShieldCheck,
  refresh: RefreshCw,
}

function HomePage() {
  const content = useSiteContent()
  const categoryCards = content?.categoryCards?.length
    ? content.categoryCards
    : defaultCategoryCards
  const diffuserOptions = content?.diffuserOptions?.length
    ? content.diffuserOptions
    : defaultDiffuserOptions
  const trustItems = (content?.trustItems?.length ? content.trustItems : defaultTrustItems).map(
    (item) => ({ ...item, icon: trustIcons[item.icon] || Sparkles })
  )
  const testimonials = content?.testimonials?.length
    ? content.testimonials
    : defaultTestimonials

  const [selectedIndex, setSelectedIndex] = useState(0)
  const optionCount = diffuserOptions.length
  const activeIndex = optionCount ? selectedIndex % optionCount : 0

  function selectDiffuserOffset(offset) {
    if (!optionCount) return
    setSelectedIndex((current) => (current + offset + optionCount) % optionCount)
  }

  // Automatically change selected diffuser every 2 seconds
  useEffect(() => {
    if (optionCount < 2) return undefined
    const timer = window.setInterval(() => {
      setSelectedIndex((current) => (current + 1) % optionCount)
    }, 2000)

    return () => window.clearInterval(timer)
  }, [optionCount])

  return (
    <main className="bg-white">
      <HeroBanner />

      {/* DIFFUSER SELECTOR */}
      <section className="bg-[#f4f1eb] py-14 sm:py-20">
        <div className="mx-auto max-w-360 px-4 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-500">
              Diffuser Selector // Orbital
            </p>

            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-5xl">
              Choose Your Cold-Air Diffuser
            </h2>
          </div>

          {/* RESPONSIVE DIFFUSER CARDS */}
          <div className="relative rounded-2xl border border-neutral-300 bg-white p-2 sm:p-4">
            <div className="grid grid-cols-1 gap-2 bg-[#f4f1eb] sm:grid-cols-4 sm:gap-3">
              {diffuserOptions.map((option, index) => {
                const isSelected = activeIndex === index

                return (
                  <button
                    key={option.name}
                    type="button"
                    aria-label={`Select ${option.name}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedIndex(index)}
                    className={`${
                      isSelected ? 'flex' : 'hidden sm:flex'
                    } group relative min-w-0 flex-col overflow-hidden rounded-xl border p-3 text-left transition-all duration-300 sm:p-4 ${
                      isSelected
                        ? 'border-black bg-black text-white shadow-lg'
                        : 'border-neutral-200 bg-white text-black hover:border-neutral-500'
                    }`}
                  >
                    <span className="text-[9px] font-bold tracking-[0.18em] opacity-60 sm:text-[10px]">
                      0{index + 1}
                    </span>

                    <div className="mt-3 flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-lg bg-[#f4f1eb]">
                      <img
                        src={option.image}
                        alt={option.name}
                        loading="eager"
                        className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105 sm:p-3"
                      />
                    </div>

                    <div className="mt-3 min-h-[65px]">
                      <h3 className="break-words font-display text-xs font-bold uppercase leading-tight sm:text-sm">
                        {option.name}
                      </h3>

                      <p className="mt-1 text-[9px] leading-4 opacity-65 sm:text-[10px]">
                        {option.use}
                      </p>
                    </div>

                    <ArrowRight
                      className="mt-2 self-end transition-transform group-hover:translate-x-1"
                      size={16}
                    />
                  </button>
                )
              })}
            </div>

            {/* LEFT ARROW */}
            <button
              type="button"
              aria-label="Previous diffuser"
              onClick={() => selectDiffuserOffset(-1)}
              className="absolute -left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-300 bg-white text-black shadow-md transition hover:bg-black hover:text-white sm:-left-5 sm:h-11 sm:w-11"
            >
              <ChevronLeft size={20} />
            </button>

            {/* RIGHT ARROW */}
            <button
              type="button"
              aria-label="Next diffuser"
              onClick={() => selectDiffuserOffset(1)}
              className="absolute -right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-300 bg-white text-black shadow-md transition hover:bg-black hover:text-white sm:-right-5 sm:h-11 sm:w-11"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* AROMAPRO EDITORIAL SECTION */}
      <section className="overflow-hidden border-b border-neutral-200 bg-[#f4f1eb]">
        <div className="mx-auto grid max-w-360 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[420px] overflow-hidden lg:min-h-[650px]">
            <img
              alt="AromaPro essential oil in a warm, premium setting"
              className="h-full w-full object-cover"
              loading="lazy"
              src="/aromapro-editorial.jpeg"
            />

            <div className="absolute bottom-5 left-5 bg-white px-4 py-3 sm:bottom-8 sm:left-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                The AromaPro Standard
              </p>

              <p className="mt-1 font-display text-lg font-bold uppercase text-black">
                Pure scent. No compromise.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500">
              Fragrance, Reimagined
            </p>

            <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.04em] text-black sm:text-5xl lg:text-6xl">
              Turn Every Space Into A Feeling.
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base">
              AromaPro brings hotel-level scenting into the spaces you live,
              work and create in. Our waterless cold-air systems preserve
              every fragrance note and distribute it evenly, quietly and
              beautifully.
            </p>

            <div className="mt-8 grid gap-6 border-t border-neutral-300 pt-8 sm:grid-cols-2">
              <div>
                <span className="font-display text-3xl font-bold text-black">
                  0%
                </span>

                <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-black">
                  Water or alcohol
                </p>

                <p className="mt-2 text-xs leading-5 text-neutral-600">
                  Pure fragrance oils with no dilution or residue.
                </p>
              </div>

              <div>
                <span className="font-display text-3xl font-bold text-black">
                  24/7
                </span>

                <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-black">
                  Programmable diffusion
                </p>

                <p className="mt-2 text-xs leading-5 text-neutral-600">
                  Set your preferred intensity and schedule.
                </p>
              </div>
            </div>

            <Link
              className="mt-9 inline-flex w-fit items-center gap-2 border-b border-black pb-1 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:border-neutral-500 hover:text-neutral-600"
              to="/diffusers"
            >
              Discover The Technology <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="w-full py-10 sm:py-14" id="collections">
        <div className="mb-5 flex items-end justify-between px-4 sm:px-8 lg:px-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
              Shop By Category
            </p>

            <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
              Explore The Lineup
            </h2>
          </div>

          <Link
            className="text-xs font-bold uppercase tracking-[0.14em] text-black underline underline-offset-4 hover:text-neutral-600"
            to="/shop"
          >
            View All
          </Link>
        </div>

        <div className="grid w-full grid-cols-2 gap-1 sm:gap-1.5 lg:grid-cols-4">
          {categoryCards.map((card) => (
            <Link
              className="group relative isolate aspect-[3/4] overflow-hidden bg-neutral-900"
              key={card.title}
              to={card.to}
            >
              <img
                alt={card.alt}
                className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
                src={card.image}
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
              />

              <div className="flex h-full flex-col justify-end p-4 text-white sm:p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-300">
                  {card.tag}
                </span>

                <h3 className="mt-1 font-display text-lg font-bold uppercase tracking-[-0.02em] sm:text-2xl">
                  {card.title}
                </h3>

                <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90 transition group-hover:translate-x-1">
                  Shop <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FeaturedProducts />

      {/* SIGNATURE SCENTS */}
      <SignatureScentsSplit />

      {/* ROOM DIFFUSERS */}
      <RoomDiffusersSection />

      {/* CUSTOM BUNDLE SECTION */}
      <section className="bg-black py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-360 gap-10 px-4 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-400">
              Create Your Bundle // Save 15%
            </p>

            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-[-0.03em] sm:text-5xl">
              Build Your Custom Scenting System.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-neutral-400">
              Pair a precision diffuser with a signature fragrance oil and
              create a complete atmosphere built around your space.
            </p>

            <Link
              className="mt-8 inline-flex items-center gap-2 border-b border-white pb-1 text-xs font-bold uppercase tracking-[0.14em]"
              to="/shop"
            >
              Start Your Bundle <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-px border border-neutral-700 bg-neutral-700 sm:grid-cols-3">
            {[
              ['01', 'Choose A Diffuser', 'Home, portable or commercial'],
              ['02', 'Choose An Oil', 'A scent that suits your mood'],
              ['03', 'Save 15%', 'Complete your custom setup'],
            ].map(([number, title, description]) => (
              <div className="bg-neutral-950 p-6 sm:p-8" key={number}>
                <span className="font-display text-3xl font-bold text-neutral-700">
                  {number}
                </span>

                <h3 className="mt-14 font-display text-lg font-bold uppercase">
                  {title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-neutral-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE STEPS */}
      <section className="bg-[#ece8df] py-14 sm:py-20">
        <div className="mx-auto max-w-360 px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
              Simple By Design
            </p>

            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-5xl">
              Your Atmosphere In Three Steps
            </h2>
          </div>

          <div className="mt-10 grid gap-px border border-neutral-300 bg-neutral-300 md:grid-cols-3">
            {scentingSteps.map((step) => {
              const Icon = step.icon

              return (
                <article
                  className="bg-white p-6 sm:p-8"
                  key={step.number}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-bold text-neutral-300">
                      {step.number}
                    </span>

                    <Icon size={26} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-12 font-display text-xl font-bold uppercase text-black">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-neutral-600">
                    {step.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROMOTIONS */}
      <section className="mx-auto grid max-w-360 gap-3 px-4 pb-14 sm:grid-cols-2 sm:gap-4 sm:px-8 lg:px-12">
        <div className="group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden bg-neutral-900 p-6 text-white sm:min-h-[460px] sm:p-8">
          <img
            alt="The portable AromaPro Mini-Pro diffuser"
            className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            src={images.miniPro}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
          />

          <span className="w-fit bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-black">
            Portable Edit
          </span>

          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] sm:text-4xl">
            Small In Form. Unforgettable.
          </h2>

          <p className="mt-2 max-w-md text-sm text-neutral-200">
            Meet the rechargeable Mini-Pro. Cordless waterless diffusion for
            wherever you move.
          </p>

          <Link
            className="mt-5 inline-flex w-fit items-center gap-2 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
            to="/products/mini-pro"
          >
            Discover Mini-Pro <ArrowRight size={14} />
          </Link>
        </div>

        <div className="group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden bg-neutral-900 p-6 text-white sm:min-h-[460px] sm:p-8">
          <img
            alt="AromaPro sample oil kit"
            className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            src={images.sampleKit}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
          />

          <span className="w-fit bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-black">
            Discovery Kit
          </span>

          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] sm:text-4xl">
            Find Your Signature Scent.
          </h2>

          <p className="mt-2 max-w-md text-sm text-neutral-200">
            Curated fragrance oil blends inspired by iconic hotels and modern
            sanctuaries.
          </p>

          <Link
            className="mt-5 inline-flex w-fit items-center gap-2 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
            to="/shop?category=fragrance-oils"
          >
            Shop Oils <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* COMMERCIAL CTA */}
      <section className="bg-black py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-360 flex-col items-start justify-between gap-6 px-4 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
              AromaPro For Business
            </p>

            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] sm:text-4xl">
              Scenting For Hotels, Retail & Studios
            </h2>

            <p className="mt-2 max-w-xl text-sm text-neutral-300">
              Elevate your brand atmosphere with high-capacity HVAC and
              standalone commercial diffusers.
            </p>
          </div>

          <Link
            className="inline-flex shrink-0 items-center gap-2 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
            to="/contact"
          >
            Book A Consultation <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-360 px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                Loved Across Australia
              </p>

              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
                Stories From Our Community
              </h2>
            </div>

            <div
              className="flex items-center gap-1 text-black"
              aria-label="Five out of five stars"
            >
              {[0, 1, 2, 3, 4].map((star) => (
                <Star className="fill-black" key={star} size={15} />
              ))}

              <span className="ml-2 text-xs font-bold uppercase tracking-[0.12em]">
                5.0 average
              </span>
            </div>
          </div>

          <div className="grid divide-y divide-neutral-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {testimonials.map((testimonial) => (
              <figure
                className="py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
                key={testimonial.name}
              >
                <blockquote className="font-display text-xl leading-8 text-black">
                  “{testimonial.quote}”
                </blockquote>

                <figcaption className="mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                  {testimonial.name} · {testimonial.location}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST ITEMS */}
      <section
        aria-label="AromaPro values"
        className="border-t border-neutral-200 bg-neutral-50"
      >
        <div className="mx-auto grid max-w-360 grid-cols-2 divide-x divide-y divide-neutral-200 sm:grid-cols-4 sm:divide-y-0">
          {trustItems.map((item) => {
            const Icon = item.icon

            return (
              <div
                className="flex items-start gap-3.5 p-5 sm:p-7"
                key={item.title}
              >
                <Icon
                  className="mt-0.5 shrink-0 text-black"
                  size={20}
                  strokeWidth={1.8}
                />

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-black">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-neutral-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export default HomePage
