import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../components/product/ProductCard.jsx'
import { images } from '../data/products.js'
import { useProducts } from '../context/siteDataContext.js'

function FragranceOilsPage() {
  const products = useProducts()
  const oils = products.filter((item) => item.categorySlug === 'fragrance-oils')

  return (
    <main className="min-h-[65vh] bg-white">
      <section className="grid border-b border-neutral-200 bg-neutral-50 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:px-14 lg:py-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            02 · Signature Blends
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-black sm:text-6xl">
            Fragrance Oils
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-neutral-600">
            Undiluted, luxury-grade fragrance oils formulated specifically for cold-air nebulising diffusers. No water, no residue.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center gap-2 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              to="/products/oils-sample-kit"
            >
              Try Sample Kit <ArrowRight size={14} />
            </Link>
            <Link
              className="inline-flex items-center gap-2 border border-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
              to="/diffusers"
            >
              Shop Diffusers
            </Link>
          </div>
        </div>
        <div className="relative min-h-[300px] overflow-hidden bg-neutral-200 lg:min-h-[420px]">
          <img
            alt="AromaPro signature fragrance oil bottle"
            className="h-full w-full object-cover"
            src={images.regal}
          />
        </div>
      </section>

      <section className="mx-auto max-w-360 px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
          <span>{oils.length} Signature Oils</span>
          <span>Prices in AUD</span>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {oils.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default FragranceOilsPage
