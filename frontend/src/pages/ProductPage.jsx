import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, Heart, ShieldCheck, Truck } from 'lucide-react'
import ProductGallery from '../components/product/ProductGallery.jsx'
import SizeSelector from '../components/product/SizeSelector.jsx'
import { useProducts } from '../context/siteDataContext.js'
import useCart from '../hooks/useCart.js'
import useWishlist from '../hooks/useWishlist.js'
import { formatPrice } from '../utils/formatPrice.js'

function ProductPage() {
  const { slug } = useParams()
  const products = useProducts()
  const product = products.find((item) => item.slug === slug)
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] ?? 'Standard')
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  useEffect(() => {
    if (!added) return undefined
    const timer = window.setTimeout(() => setAdded(false), 1800)
    return () => window.clearTimeout(timer)
  }, [added])

  if (!product) {
    return (
      <main className="flex min-h-[55vh] flex-col items-center justify-center bg-white px-5 text-center">
        <h1 className="font-display text-3xl font-bold uppercase text-black sm:text-4xl">
          Product Not Found
        </h1>
        <Link
          className="mt-6 bg-black px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
          to="/shop"
        >
          Explore Collection
        </Link>
      </main>
    )
  }

  const wishlisted = isWishlisted(product.id)
  const discountPercent =
    product.compareAt && product.compareAt > product.price
      ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
      : 0

  return (
    <main className="mx-auto min-h-[65vh] max-w-360 bg-white px-4 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
      <Link
        className="mb-6 inline-flex w-fit items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 transition hover:text-black"
        to="/shop"
      >
        <ArrowLeft size={14} />
        Back to Shop
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <ProductGallery image={product.image} name={product.name} />

        <section className="flex flex-col justify-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
          {product.category}
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-black sm:text-5xl">
          {product.name}
        </h1>

        <div className="mt-4 flex items-center gap-3">
          <span className="text-xl font-bold text-black">
            {product.pricePrefix ? `${product.pricePrefix} ` : ''}
            {formatPrice(product.price)}
          </span>
          {product.compareAt > product.price && (
            <del className="text-sm text-neutral-400">{formatPrice(product.compareAt)}</del>
          )}
          {discountPercent > 0 && (
            <span className="bg-rose-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
              SAVE {discountPercent}%
            </span>
          )}
        </div>

        <p className="mt-5 max-w-lg text-sm leading-6 text-neutral-600">
          {product.description}
        </p>

        <div className="mt-6">
          <SizeSelector
            onSelect={setSelectedSize}
            selectedSize={selectedSize}
            sizes={product.sizes}
          />
        </div>

        <div className="mt-7 flex gap-3">
          <button
            className={`flex min-h-13 flex-1 cursor-pointer items-center justify-between px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition ${
              added ? 'bg-emerald-700 hover:bg-emerald-700' : 'bg-black hover:bg-neutral-800'
            }`}
            onClick={() => {
              addItem(product, selectedSize)
              setAdded(true)
            }}
            type="button"
          >
            <span>{added ? 'Added To Bag ✓' : 'Add To Bag'}</span>
            <span>{formatPrice(product.price)}</span>
          </button>

          <button
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wishlisted}
            className="flex h-13 w-13 items-center justify-center border border-neutral-300 bg-white text-black transition hover:border-black"
            onClick={() => toggleWishlist(product)}
            type="button"
          >
            <Heart className={wishlisted ? 'fill-rose-600 text-rose-600' : ''} size={18} />
          </button>
        </div>

        <div className="mt-8 grid gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-600 sm:grid-cols-2">
          <div className="flex items-center gap-2.5">
            <Truck size={16} className="text-black" />
            <span>Free express shipping over $150</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck size={16} className="text-black" />
            <span>Waterless cold-air technology</span>
          </div>
        </div>
        </section>
      </div>
    </main>
  )
}

export default ProductPage
