import { products } from '../data/products.js'
import ProductCard from '../components/product/ProductCard.jsx'
import { categories } from '../data/categories.js'

function ShopPage() {
  const searchParams = new URLSearchParams(window.location.search)
  const category = searchParams.get('category')
  const query = searchParams.get('query')?.trim().toLowerCase() ?? ''
  const rawQuery = searchParams.get('query')?.trim() ?? ''
  const visibleProducts = products.filter((product) => (
    (!category || product.categorySlug === category)
    && (!query || `${product.name} ${product.category}`.toLowerCase().includes(query))
  ))
  const categoryName = categories.find((item) => item.slug === category)?.name

  return (
    <main className="min-h-[65vh] bg-[#fbfaf6]">
      <div className="border-b border-[#e7e4dc] bg-[#f2f0e9] px-5 py-12 sm:px-10 sm:py-16 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#778674]">The AromaPro collection</p>
          <h1 className="font-serif text-5xl tracking-[-0.045em] text-[#1e3028] sm:text-6xl">{rawQuery ? `Search: ${rawQuery}` : (categoryName ?? 'Shop all')}</h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-[#68746a]">Fragrance and scenting, thoughtfully chosen for every space.</p>
        </div>
      </div>
      <section className="mx-auto max-w-[1440px] px-5 py-9 sm:px-10 lg:px-14 lg:py-12">
        <div className="mb-6 flex items-center justify-between border-b border-[#e7e4dc] pb-4 text-[10px] font-medium uppercase tracking-[0.14em] text-[#788177]">
          <span>{visibleProducts.length} {visibleProducts.length === 1 ? 'essential' : 'essentials'}</span><span>Prices in AUD</span>
        </div>
        {visibleProducts.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-6">
            {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="flex min-h-[330px] flex-col items-center justify-center px-6 text-center">
            <span aria-hidden="true" className="font-serif text-3xl text-[#a28d60]">✳</span><h2 className="mt-4 font-serif text-3xl text-[#1e3028]">Nothing found just yet.</h2><p className="mt-2 text-sm text-[#68746a]">Try a different search or explore the full collection.</p><a className="mt-6 bg-[#1e3b32] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#315c4d]" href="/shop">Browse all products</a>
          </div>
        )}
      </section>
    </main>
  )
}

export default ShopPage
