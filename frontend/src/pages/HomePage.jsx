import { Link } from 'react-router'
import { ArrowRight, RefreshCw, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import FeaturedProducts from '../components/home/FeaturedProducts.jsx'
import HeroBanner from '../components/home/HeroBanner.jsx'
import { images } from '../data/products.js'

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

function HomePage() {
  return (
    <main className="bg-white">
      <HeroBanner />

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
