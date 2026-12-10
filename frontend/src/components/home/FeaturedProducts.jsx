import { products } from '../../data/products.js'
import ProductCard from '../product/ProductCard.jsx'

function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">Picked for you</p>
          <h2 className="mt-2 text-3xl font-black">Best sellers</h2>
        </div>
        <a className="text-sm font-semibold underline underline-offset-4" href="/shop">View all</a>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default FeaturedProducts
