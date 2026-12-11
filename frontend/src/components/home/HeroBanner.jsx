import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

function HeroBanner() {
  return (
    <section className="relative isolate -mt-16 min-h-[calc(100dvh-33px)] overflow-hidden bg-black text-white">
      <video
        autoPlay
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
        loop
        muted
        playsInline
        poster="//hkww4x-0e.myshopify.com/cdn/shop/files/preview_images/4cc965715ecb415399217d75ad06ab83.thumbnail.0000000000_small.jpg?v=1796719049"
        preload="auto"
      >
        <source
          src="//hkww4x-0e.myshopify.com/cdn/shop/videos/c/vp/4cc965715ecb415399217d75ad06ab83/4cc965715ecb415399217d75ad06ab83.HD-720p-3.0Mbps-104332178.mp4?v=0"
          type="video/mp4"
        />
      </video>
      <img
        alt="Luxury hotel scenting in an elegant interior"
        className="pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover"
        fetchPriority="high"
        src="//hkww4x-0e.myshopify.com/cdn/shop/files/WhatsApp_Image_2026-12-09_at_11.50.20_AM.jpg?v=1796798187&width=1920"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-black/10"
      />

      <div className="mx-auto flex min-h-[calc(100dvh-33px)] max-w-360 items-end px-4 pb-16 pt-28 sm:px-8 sm:pb-20 lg:px-12">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl lg:text-[64px]">
            Luxury Hotel Scents.
            <br />
            Your Space.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-neutral-200 sm:text-base">
            Transform your home or business with premium waterless scent diffusers and luxury
            hotel-inspired fragrance oils.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex min-w-52 items-center justify-center gap-3 bg-white px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-black transition hover:-translate-y-0.5 hover:bg-neutral-200"
              to="/diffusers"
            >
              Shop Diffusers
              <ArrowRight size={15} />
            </Link>
            <Link
              className="inline-flex min-w-52 items-center justify-center border border-white/60 bg-black/40 px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md transition hover:bg-white/15"
              to="/fragrance-oils"
            >
              Explore Fragrances
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
