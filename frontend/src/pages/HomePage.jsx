import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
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
import { images, products } from '../data/products.js'

const categoryCards = [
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

const trustItems = [
  { icon: Sparkles, title: 'Waterless Cold-Air', desc: 'Pure micro-mist diffusion' },
  { icon: Truck, title: 'Express Dispatch', desc: 'Fast Australia-wide shipping' },
  { icon: ShieldCheck, title: 'Australian Support', desc: 'Dedicated Melbourne team' },
  { icon: RefreshCw, title: 'Easy Returns', desc: '30-day peace of mind' },
]

const scentingSteps = [
  {
    icon: Droplets,
    number: '01',
    title: 'Choose Your Oil',
    description: 'Select from our curated collection of refined, long-lasting fragrance blends.',
  },
  {
    icon: Wind,
    number: '02',
    title: 'Set The Atmosphere',
    description: 'Use cold-air diffusion to create a clean, consistent scent without heat or water.',
  },
  {
    icon: Timer,
    number: '03',
    title: 'Enjoy Every Moment',
    description: 'Control intensity and scheduling to keep your space inviting from morning to night.',
  },
]

const testimonials = [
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

const diffuserOptions = [
  {
    name: 'Aura Mini',
    coverage: 'Up to 1,200 sq. ft.',
    use: 'Bedroom & Flat',
    price: '$179',
    slug: 'mini-pro',
    image: images.miniPro,
  },
  {
    name: 'X100Pro',
    coverage: 'Up to 2,000 sq. ft.',
    use: 'Living Room & Studio',
    price: '$120',
    slug: 'x100pro',
    image: images.x100pro,
  },
  {
    name: 'X60',
    coverage: 'Up to 800 sq. ft.',
    use: 'Bedroom & Office',
    price: '$95',
    slug: 'x60',
    image: images.x60,
  },
  {
    name: 'A300',
    coverage: 'Up to 3,000 sq. ft.',
    use: 'Retail & Hospitality',
    price: '$199',
    slug: 'a300',
    image: images.a300,
  },
]

function HomePage() {
  const [selectedDiffuser, setSelectedDiffuser] = useState(diffuserOptions[0])
  const selectedProduct = products.find((product) => product.slug === selectedDiffuser.slug)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSelectedDiffuser((current) => {
        const currentIndex = diffuserOptions.findIndex(
          (option) => option.name === current.name,
        )
        return diffuserOptions[(currentIndex + 1) % diffuserOptions.length]
      })
    }, 2000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <main className="bg-white">
      <HeroBanner />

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

          <div className="grid overflow-hidden border border-neutral-300 bg-white lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid grid-cols-2 gap-px bg-neutral-300 border-b border-neutral-300 lg:border-b-0 lg:border-r">
              {diffuserOptions.map((option, index) => (
                <button
                  aria-pressed={selectedDiffuser.name === option.name}
                  className={`group relative min-h-44 p-5 text-left transition sm:min-h-56 sm:p-7 ${
                    selectedDiffuser.name === option.name
                      ? 'bg-black text-white'
                      : 'bg-white text-black hover:bg-neutral-100'
                  }`}
                  key={option.name}
                  onClick={() => setSelectedDiffuser(option)}
                  type="button"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-55">
                    0{index + 1}
                  </span>
                  <span className="mt-10 block font-display text-xl font-bold uppercase sm:text-2xl">
                    {option.name}
                  </span>
                  <span className="mt-2 block text-xs opacity-65">{option.use}</span>
                  <ArrowRight
                    className="absolute bottom-5 right-5 transition group-hover:translate-x-1"
                    size={18}
                  />
                </button>
              ))}
            </div>

            <div className="grid min-h-[460px] sm:grid-cols-[1fr_0.85fr]">
              <div className="relative min-h-[320px] overflow-hidden bg-[#ece9e2]">
                <img
                  alt={selectedDiffuser.name}
                  className="h-full w-full object-cover transition duration-500"
                  src={selectedDiffuser.image}
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                  Selected System
                </p>
                <h3 className="mt-3 font-display text-3xl font-bold uppercase text-black">
                  {selectedDiffuser.name}
                </h3>
                <p className="mt-4 text-sm leading-6 text-neutral-600">
                  {selectedDiffuser.coverage}
                  <br />
                  {selectedDiffuser.use}
                </p>
                <p className="mt-6 font-display text-2xl font-bold text-black">
                  {selectedDiffuser.price}
                </p>
                <div className="mt-7 flex flex-col gap-3">
                  <Link
                    className="inline-flex items-center justify-center bg-black px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
                    to={`/products/${selectedDiffuser.slug}`}
                  >
                    View Details
                  </Link>
                  {selectedProduct && (
                    <Link
                      className="inline-flex items-center justify-center border border-black px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
                      to="/shop"
                    >
                      Explore Collection
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
              AromaPro brings hotel-level scenting into the spaces you live, work and create in.
              Our waterless cold-air systems preserve every fragrance note and distribute it evenly,
              quietly and beautifully.
            </p>

            <div className="mt-8 grid gap-6 border-t border-neutral-300 pt-8 sm:grid-cols-2">
              <div>
                <span className="font-display text-3xl font-bold text-black">0%</span>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-black">
                  Water or alcohol
                </p>
                <p className="mt-2 text-xs leading-5 text-neutral-600">
                  Pure fragrance oils with no dilution or residue.
                </p>
              </div>
              <div>
                <span className="font-display text-3xl font-bold text-black">24/7</span>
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

      <SignatureScentsSplit />

      <RoomDiffusersSection />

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
              Pair a precision diffuser with a signature fragrance oil and create a complete
              atmosphere built around your space.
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
                <span className="font-display text-3xl font-bold text-neutral-700">{number}</span>
                <h3 className="mt-14 font-display text-lg font-bold uppercase">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-neutral-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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

          <div className="mt-10 grid gap-px bg-neutral-300 border border-neutral-300 md:grid-cols-3">
            {scentingSteps.map((step) => {
              const Icon = step.icon
              return (
                <article className="bg-white p-6 sm:p-8" key={step.number}>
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

      <section className="mx-auto grid max-w-360 gap-3 px-4 pb-14 sm:grid-cols-2 sm:gap-4 sm:px-8 lg:px-12">
        <div className="group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden bg-neutral-900 p-6 text-white sm:min-h-[460px] sm:p-8">
          <img
            alt="The portable AromaPro Mini-Pro diffuser"
            className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            src={images.miniPro}
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <span className="w-fit bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-black">
            Portable Edit
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] sm:text-4xl">
            Small In Form. Unforgettable.
          </h2>
          <p className="mt-2 max-w-md text-sm text-neutral-200">
            Meet the rechargeable Mini-Pro. Cordless waterless diffusion for wherever you move.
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
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <span className="w-fit bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-black">
            Discovery Kit
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] sm:text-4xl">
            Find Your Signature Scent.
          </h2>
          <p className="mt-2 max-w-md text-sm text-neutral-200">
            Curated fragrance oil blends inspired by iconic hotels and modern sanctuaries.
          </p>
          <Link
            className="mt-5 inline-flex w-fit items-center gap-2 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
            to="/shop?category=fragrance-oils"
          >
            Shop Oils <ArrowRight size={14} />
          </Link>
        </div>
      </section>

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
              Elevate your brand atmosphere with high-capacity HVAC and standalone commercial diffusers.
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
            <div className="flex items-center gap-1 text-black" aria-label="Five out of five stars">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star className="fill-black" key={star} size={15} />
              ))}
              <span className="ml-2 text-xs font-bold uppercase tracking-[0.12em]">5.0 average</span>
            </div>
          </div>

          <div className="grid divide-y divide-neutral-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {testimonials.map((testimonial) => (
              <figure className="py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0" key={testimonial.name}>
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

      <section aria-label="AromaPro values" className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-360 grid-cols-2 divide-x divide-y divide-neutral-200 sm:grid-cols-4 sm:divide-y-0">
          {trustItems.map((item) => {
            const Icon = item.icon
            return (
              <div className="flex items-start gap-3.5 p-5 sm:p-7" key={item.title}>
                <Icon className="mt-0.5 shrink-0 text-black" size={20} strokeWidth={1.8} />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-black">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-600">{item.desc}</p>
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
