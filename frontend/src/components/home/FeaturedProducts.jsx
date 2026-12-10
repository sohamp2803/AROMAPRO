import { products } from '../../data/products.js'
import ProductCard from '../product/ProductCard.jsx'

function FeaturedProducts() {
  const featured = products.slice(0, 8)

  return (
    <section className="bg-[#f6f4ee] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-8 flex items-end justify-between gap-5 sm:mb-10">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#778674]">The AromaPro edit</p>
            <h2 className="font-serif text-4xl tracking-[-0.035em] text-[#1e3028] sm:text-5xl">Best sellers</h2>
          </div>
          <a className="mb-1 hidden border-b border-[#8d9a8c] pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#263b31] transition hover:border-[#1e3028] sm:inline-flex sm:gap-3" href="/shop">View all products <span aria-hidden="true">↗</span></a>
        </div>
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-3 sm:mx-0 sm:gap-5 sm:px-0 lg:gap-6">
          {featured.map((product) => (
            <div className="w-[72vw] max-w-[280px] shrink-0 snap-start sm:w-[250px] sm:max-w-none lg:w-[280px]" key={product.id}><ProductCard product={product} /></div>
          ))}
        </div>
        <a className="mt-7 inline-flex gap-3 border-b border-[#8d9a8c] pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#263b31] sm:hidden" href="/shop">View all products <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  )
}

export default FeaturedProducts
