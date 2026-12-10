import { Link, useSearchParams } from 'react-router'
import ProductCard from '../components/product/ProductCard.jsx'
import { categories } from '../data/categories.js'
import { products } from '../data/products.js'

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category')
  const query = searchParams.get('query')?.trim().toLowerCase() ?? ''
  const rawQuery = searchParams.get('query')?.trim() ?? ''

  const visibleProducts = products.filter(
    (product) =>
      (!category || product.categorySlug === category) &&
      (!query || `${product.name} ${product.category}`.toLowerCase().includes(query)),
  )

  const categoryName = categories.find((item) => item.slug === category)?.name

  function selectCategory(slug) {
    const next = new URLSearchParams(searchParams)
    if (slug) {
      next.set('category', slug)
    } else {
      next.delete('category')
    }
    setSearchParams(next)
  }

  return (
    <main className="min-h-[65vh] bg-white">
      <div className="border-b border-neutral-200 bg-neutral-50 px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="mx-auto max-w-360">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            The AromaPro Collection
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-black sm:text-5xl">
            {rawQuery ? `Search: ${rawQuery}` : (categoryName ?? 'All Products')}
          </h1>
          <p className="mt-3 max-w-lg text-sm text-neutral-600">
            Waterless cold-air diffusers, signature oils, and commercial scenting essentials.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              className={`px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition ${
                !category
                  ? 'bg-black text-white'
                  : 'border border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black'
              }`}
              onClick={() => selectCategory(null)}
              type="button"
            >
              All
            </button>
            {categories.map((item) => (
              <button
                className={`px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition ${
                  category === item.slug
                    ? 'bg-black text-white'
                    : 'border border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black'
                }`}
                key={item.slug}
                onClick={() => selectCategory(item.slug)}
                type="button"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-360 px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
          <span>
            {visibleProducts.length} {visibleProducts.length === 1 ? 'Product' : 'Products'}
          </span>
          <span>Prices in AUD</span>
        </div>

        {visibleProducts.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center">
            <h2 className="font-display text-2xl font-bold uppercase text-black">
              Nothing found just yet.
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Try a different search or browse the full collection.
            </p>
            <Link
              className="mt-6 bg-black px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              to="/shop"
            >
              Browse All Products
            </Link>
          </div>
        )}
      </section>
    </main>
  )
}

export default ShopPage
