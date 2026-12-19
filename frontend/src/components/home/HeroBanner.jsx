import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useSiteContent } from '../../context/siteDataContext.js'

const defaultSlides = [
  {
    src: '/hero-aromapro-light.jpeg',
    alt: 'AromaPro diffuser and fragrance oils in a warm, light setting',
  },
  {
    src: '/hero-aromapro-dark.jpeg',
    alt: 'AromaPro diffuser and fragrance oils in a dramatic dark setting',
  },
  {
    src: '/hero-aromapro-neutral.jpeg',
    alt: 'AromaPro diffuser and fragrance oils in a neutral setting',
  },
]

function HeroBanner() {
  const content = useSiteContent()
  const hero = content?.hero || {}
  const slides = hero.slides?.length ? hero.slides : defaultSlides
  const title = hero.title || 'Luxury Hotel Scents.'
  const titleLine2 = hero.titleLine2 || 'Your Space.'
  const subtitle =
    hero.subtitle ||
    'Transform your home or business with premium waterless scent diffusers and luxury hotel-inspired fragrance oils.'
  const primaryCta = hero.primaryCta || { label: 'Shop Diffusers', to: '/diffusers' }
  const secondaryCta = hero.secondaryCta || { label: 'Explore Fragrances', to: '/fragrance-oils' }
  const [activeIndex, setActiveIndex] = useState(0)
  const safeIndex = activeIndex % Math.max(slides.length, 1)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % Math.max(slides.length, 1))
    }, 4500)

    return () => window.clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative isolate -mt-16 min-h-[calc(100dvh-33px)] overflow-hidden bg-black text-white">
      {slides.map((slide, index) => (
        <img
          alt={slide.alt}
          aria-hidden={index !== safeIndex}
          className={`pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover transition-opacity duration-1000 ${
            index === safeIndex ? 'opacity-100' : 'opacity-0'
          }`}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          key={slide.src}
          src={slide.src}
        />
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-black/10"
      />

      <div className="mx-auto flex min-h-[calc(100dvh-33px)] max-w-360 items-end px-4 pb-16 pt-28 sm:px-8 sm:pb-20 lg:px-12">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl lg:text-[64px]">
            {title}
            <br />
            {titleLine2}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-neutral-200 sm:text-base">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex min-w-52 items-center justify-center gap-3 bg-white px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-black transition hover:-translate-y-0.5 hover:bg-neutral-200"
              to={primaryCta.to}
            >
              {primaryCta.label}
              <ArrowRight size={15} />
            </Link>
            <Link
              className="inline-flex min-w-52 items-center justify-center border border-white/60 bg-black/40 px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md transition hover:bg-white/15"
              to={secondaryCta.to}
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((slide, index) => (
          <button
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === safeIndex ? 'true' : undefined}
            className={`h-1 rounded-full transition-all ${
              index === safeIndex ? 'w-8 bg-white' : 'w-3 bg-white/45 hover:bg-white/80'
            }`}
            key={slide.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  )
}

export default HeroBanner
