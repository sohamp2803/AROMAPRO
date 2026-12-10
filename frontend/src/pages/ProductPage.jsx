import { useState } from 'react'
import ProductGallery from '../components/product/ProductGallery.jsx'
import { products } from '../data/products.js'
import useCart from '../hooks/useCart.js'
import { formatPrice } from '../utils/formatPrice.js'

function ProductPage() {
  const slug = window.location.pathname.split('/').filter(Boolean).at(-1)
  const product = products.find((item) => item.slug === slug)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  if (!product) {
    return <main className="flex min-h-[50vh] flex-col items-center justify-center bg-[#fbfaf6] px-5 text-center"><h1 className="font-serif text-4xl text-[#1e3028]">Product not found</h1><a className="mt-6 bg-[#1e3b32] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#315c4d]" href="/shop">Explore the collection</a></main>
  }

  return (
    <main className="mx-auto grid min-h-[65vh] max-w-[1440px] gap-8 bg-[#fbfaf6] px-5 py-8 sm:px-10 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-14 lg:py-16">
      <ProductGallery image={product.image} name={product.name} />
      <section className="flex flex-col justify-center py-4 lg:px-8">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#778674]">{product.category}</p>
        <h1 className="font-serif text-5xl tracking-[-0.045em] text-[#1e3028] sm:text-6xl">{product.name}</h1>
        <p className="mt-5 flex items-center gap-3 text-lg text-[#263b31]"><span className="font-medium">{product.pricePrefix ? `${product.pricePrefix} ` : ''}{formatPrice(product.price)}</span><del className="text-sm text-[#8b9088]">{formatPrice(product.compareAt)}</del></p>
        <p className="mt-6 max-w-lg text-sm leading-7 text-[#68746a]">{product.description}</p>
        <div className="mt-8 flex items-start gap-4 border-y border-[#e7e4dc] py-5"><span aria-hidden="true" className="font-serif text-2xl text-[#a28d60]">✳</span><p className="text-xs leading-5 text-[#293d33]"><strong className="font-semibold">Considered scenting</strong><br /><span className="text-[#778177]">Explore a considered addition to your space.</span></p></div>
        <button className="mt-7 flex min-h-14 items-center justify-between bg-[#1e3b32] px-6 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#315c4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c4d]" onClick={() => { addItem(product, product.sizes[0]); setAdded(true) }} type="button"><span>{added ? 'Added to your bag ✓' : 'Add to bag'}</span><span>{formatPrice(product.price)}</span></button>
        <a className="mt-6 w-fit border-b border-[#a5ada3] pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#536356] transition hover:border-[#1e3028] hover:text-[#1e3028]" href="/shop">← Back to the collection</a>
      </section>
    </main>
  )
}

export default ProductPage
