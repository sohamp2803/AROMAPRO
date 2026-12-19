import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../components/product/ProductCard.jsx'
import { useProducts } from '../context/siteDataContext.js'

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
]

function NewDropsPage() {
  const products = useProducts()
  const [sortBy, setSortBy] = useState('featured')

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    return 0
  })

  return (
    <main className="min-h-[65vh] bg-white">
      <section className="border-b border-neutral-200 bg-black px-4 py-12 text-white sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto flex max-w-360 flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black">
              Season Edit · Latest Releases
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.03em] sm:text-6xl">
              New Drops
            </h1>
            <p className="mt-3 max-w-xl text-sm text-neutral-300">
              Our newest waterless diffusers, signature fragrance oils, and limited-run scenting essentials.
            </p>
          </div>
          <Link
            className="inline-flex w-fit items-center gap-2 border border-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-black"
            to="/shop"
          >
            Browse All <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-360 px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            {sortedProducts.length} Drops Available
          </span>
          <div className="flex items-center gap-2">
            <label className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500" htmlFor="new-drops-sort">
              Sort
            </label>
            <select
              className="border border-neutral-300 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-black outline-none focus:border-black"
              id="new-drops-sort"
              onChange={(event) => setSortBy(event.target.value)}
              value={sortBy}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default NewDropsPage
