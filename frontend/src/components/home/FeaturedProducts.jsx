import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useProducts } from '../../context/siteDataContext.js'
import ProductCard from '../product/ProductCard.jsx'

const tabs = [
  { label: 'All Drops', slug: 'all' },
  { label: 'Diffusers', slug: 'diffusers' },
  { label: 'Fragrance Oils', slug: 'fragrance-oils' },
  { label: 'Commercial', slug: 'commercial-scenting' },
]

function FeaturedProducts() {
  const products = useProducts()
  const [activeTab, setActiveTab] = useState('all')

  const filtered =
    activeTab === 'all'
      ? products.slice(0, 8)
      : products.filter((item) => item.categorySlug === activeTab).slice(0, 8)

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-360 px-4 sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
              Trending Now
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
              New Drops & Best Sellers
            </h2>
          </div>

          <Link
            className="inline-flex w-fit items-center gap-2 border border-black px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
            to="/shop"
          >
            View All
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              className={`px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition ${
                activeTab === tab.slug
                  ? 'bg-black text-white'
                  : 'border border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black'
              }`}
              key={tab.slug}
              onClick={() => setActiveTab(tab.slug)}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
