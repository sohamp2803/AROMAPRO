
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Check, Heart, Plus } from 'lucide-react'
import useCart from '../../hooks/useCart.js'
import useWishlist from '../../hooks/useWishlist.js'
import { formatPrice } from '../../utils/formatPrice.js'

function ProductCard({ product }) {
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const [added, setAdded] = useState(false)

  const wishlisted = isWishlisted(product.id)

  useEffect(() => {
    if (!added) return undefined

    const timer = window.setTimeout(() => setAdded(false), 1500)

    return () => window.clearTimeout(timer)
  }, [added])

  const discountPercent =
    product.compareAt && product.compareAt > product.price
      ? Math.round(
          ((product.compareAt - product.price) / product.compareAt) * 100
        )
      : 0

  function handleQuickAdd() {
    addItem(product, product.sizes?.[0] ?? 'Standard')
    setAdded(true)
  }

  return (
    <article className="group flex min-w-0 flex-col bg-white">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f4f4f4]">
        <Link
          aria-label={`View ${product.name}`}
          className="block h-full w-full"
          to={`/products/${product.slug}`}
        >
          <img
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            src={product.image}
          />
        </Link>

        {discountPercent > 0 && (
          <span className="absolute left-2.5 top-2.5 bg-black px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
            -{discountPercent}%
          </span>
        )}

        <button
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          className={`absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center bg-white/90 transition hover:bg-white ${
            wishlisted ? 'text-rose-600' : 'text-black'
          }`}
          onClick={() => toggleWishlist(product)}
          type="button"
        >
          <Heart
            className={wishlisted ? 'fill-rose-600' : ''}
            size={16}
            strokeWidth={1.8}
          />
        </button>

        <button
          className={`absolute inset-x-0 bottom-0 z-10 flex cursor-pointer items-center justify-center gap-1.5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-transform duration-200 focus-visible:translate-y-0 ${
            added
              ? 'translate-y-0 bg-emerald-700 hover:bg-emerald-700'
              : 'translate-y-full bg-black/90 hover:bg-black group-hover:translate-y-0'
          }`}
          onClick={handleQuickAdd}
          type="button"
        >
          {added ? <Check size={14} /> : <Plus size={14} />}
          {added ? 'Added To Bag' : 'Quick Add'}
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
          {product.category}
        </p>

        <Link
          className="mt-1 font-display text-sm font-bold uppercase tracking-[-0.01em] text-black transition hover:text-neutral-600 sm:text-base"
          to={`/products/${product.slug}`}
        >
          {product.name}
        </Link>

        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
          <span className="font-bold text-black">
            {product.pricePrefix ? `${product.pricePrefix} ` : ''}
            {formatPrice(product.price)}
          </span>

          {product.compareAt > product.price && (
            <del className="text-neutral-400">
              {formatPrice(product.compareAt)}
            </del>
          )}

          {discountPercent > 0 && (
            <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-rose-600">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
