import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { images } from '../../data/products.js'

const slides = [
  {
    id: 'atmosphere',
    tag: 'NEW DROP · THE ART OF ATMOSPHERE',
    title: 'SCENT THE FEELING OF COMING HOME.',
    subtitle: 'Waterless cold-air diffusion engineered for bold, effortless spaces.',
    ctaLabel: 'SHOP NEW DROPS',
    ctaTo: '/new-drops',
    secondaryLabel: 'EXPLORE DIFFUSERS',
    secondaryTo: '/diffusers',
    image: images.hero,
    alt: 'An elegant hotel lobby with a diffuser and soft evening light',
  },
  {
    id: 'mini-pro',
    tag: 'PORTABLE EDIT · RECHARGEABLE',
    title: 'MINI-PRO. BUILT TO MOVE.',
    subtitle: 'Cordless cold-air scenting from desk to hotel suite.',
    ctaLabel: 'SHOP MINI-PRO',
    ctaTo: '/products/mini-pro',
    secondaryLabel: 'ALL DIFFUSERS',
    secondaryTo: '/diffusers',
    image: images.miniPro,
    alt: 'The portable AromaPro Mini-Pro diffuser',
  },
  {
    id: 'amber-royale',
    tag: 'SIGNATURE COLLECTION · PURE OILS',
    title: 'ICONIC SCENTS FOR MODERN SPACES.',
    subtitle: 'Undiluted luxury fragrance oils crafted for long-lasting cold-air diffusion.',
    ctaLabel: 'SHOP FRAGRANCE OILS',
    ctaTo: '/fragrance-oils',
    secondaryLabel: 'NEW DROPS',
    secondaryTo: '/new-drops',
    image: images.amberRoyale,
    alt: 'AromaPro Amber Royale signature fragrance oil',
  },
  {
    id: 'sample-kit',
    tag: 'DISCOVERY SET · BEST SELLER',
    title: 'EXPERIENCE THE ENTIRE LINEUP.',
    subtitle: 'Test our signature blends at home before choosing your full-size favourite.',
    ctaLabel: 'SHOP SAMPLE KIT',
    ctaTo: '/products/oils-sample-kit',
    secondaryLabel: 'VIEW ALL OILS',
    secondaryTo: '/fragrance-oils',
    image: images.sampleKit,
    alt: 'AromaPro fragrance oils sample kit',
  },
  {
    id: 'commercial',
    tag: 'COMMERCIAL · LARGE SPACES',
    title: 'ELEVATE YOUR BRAND ATMOSPHERE.',
    subtitle: 'High-capacity HVAC and standalone scenting systems for hotels, retail & studios.',
    ctaLabel: 'EXPLORE COMMERCIAL',
    ctaTo: '/commercial',
    secondaryLabel: 'BOOK CONSULTATION',
    secondaryTo: '/contact',
    image: images.prestige,
    alt: 'AromaPro Prestige Aura luxury scenting',
  },
]

function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 3500)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative -mt-16 overflow-hidden bg-black text-white">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div
            className="relative isolate flex h-[calc(100dvh-33px)] min-h-[600px] w-full shrink-0 flex-col justify-end"
            key={slide.id}
          >
            <img
              alt={slide.alt}
              className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              src={slide.image}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/25"
            />

            <div className="mx-auto w-full max-w-360 px-4 pb-16 pt-28 sm:px-8 sm:pb-20 lg:px-12">
              <div className="max-w-2xl">
                <span className="inline-block bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  {slide.tag}
                </span>
                <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
                  {slide.title}
                </h1>
                <p className="mt-4 max-w-lg text-sm leading-6 text-neutral-200 sm:text-base">
                  {slide.subtitle}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    className="inline-flex items-center gap-3 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
                    to={slide.ctaTo}
                  >
                    {slide.ctaLabel}
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    className="inline-flex items-center gap-3 border border-white bg-black/40 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs transition hover:bg-white hover:text-black"
                    to={slide.secondaryTo}
                  >
                    {slide.secondaryLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-2">
        {slides.map((item, idx) => (
          <button
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeIndex ? 'w-7 bg-white' : 'w-2 bg-white/45 hover:bg-white/80'
            }`}
            key={item.id}
            onClick={() => setActiveIndex(idx)}
            type="button"
          />
        ))}
      </div>
    </section>
  )
}

export default HeroBanner
