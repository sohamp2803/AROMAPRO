import { Link } from 'react-router'
import { ArrowRight, BatteryCharging, Sparkles, Wind } from 'lucide-react'
import ProductCard from '../components/product/ProductCard.jsx'
import { images } from '../data/products.js'
import { useProducts } from '../context/siteDataContext.js'

const diffuserFeatures = [
  { icon: Wind, title: 'Cold-Air Atomisation', desc: 'Zero water, zero heat, pure scent.' },
  { icon: BatteryCharging, title: 'Cordless Options', desc: 'Portable models built for any room.' },
  { icon: Sparkles, title: 'Whisper Quiet', desc: 'Engineered for homes and studios.' },
]

function DiffusersPage() {
  const products = useProducts()
  const diffusers = products.filter((item) => item.categorySlug === 'diffusers')

  return (
    <main className="min-h-[65vh] bg-white">
      <section className="grid border-b border-neutral-200 bg-neutral-50 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:px-14 lg:py-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            01 · The Hardware
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-black sm:text-6xl">
            Diffusers
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-neutral-600">
            Precision waterless cold-air diffusers designed to fill bedrooms, living rooms, and cars with clean, consistent fragrance.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center gap-2 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              to="/products/mini-pro"
            >
              Shop Mini-Pro <ArrowRight size={14} />
            </Link>
            <Link
              className="inline-flex items-center gap-2 border border-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
              to="/fragrance-oils"
            >
              Pair With Oils
            </Link>
          </div>
        </div>
        <div className="relative min-h-[300px] overflow-hidden bg-neutral-200 lg:min-h-[420px]">
          <img
            alt="AromaPro Mini-Pro diffuser"
            className="h-full w-full object-cover"
            src={images.miniPro}
          />
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-360 divide-y divide-neutral-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {diffuserFeatures.map((feature) => {
            const Icon = feature.icon
            return (
              <div className="flex items-start gap-3.5 px-4 py-5 sm:px-8" key={feature.title}>
                <Icon className="mt-0.5 shrink-0 text-black" size={18} />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-black">
                    {feature.title}
                  </h2>
                  <p className="mt-1 text-xs text-neutral-600">{feature.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-360 px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
          <span>{diffusers.length} Diffusers</span>
          <span>Prices in AUD</span>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {diffusers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default DiffusersPage
