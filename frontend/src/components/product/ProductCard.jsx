
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Check, Eye, Heart, ShoppingBag, Star, X } from 'lucide-react'
import useCart from '../../hooks/useCart.js'
import useWishlist from '../../hooks/useWishlist.js'
import { formatPrice } from '../../utils/formatPrice.js'

function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const [added, setAdded] = useState(false)
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const variants = product.variants?.length ? product.variants : product.sizes
  const [selectedVariant, setSelectedVariant] = useState(variants[0])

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
    addItem(product, selectedVariant)
    setAdded(true)
    window.setTimeout(() => navigate('/cart'), 350)
  }

  function handleModalAdd() {
    addItem(product, selectedVariant)
    setAdded(true)
  }

  return (
    <>
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10">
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
          <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
            Save {discountPercent}%
          </span>
        )}

        <button
          aria-label={`Quick view ${product.name}`}
          className="absolute right-3 top-14 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-black shadow-sm transition hover:bg-black hover:text-white"
          onClick={() => setQuickViewOpen(true)}
          type="button"
        >
          <Eye size={17} strokeWidth={1.8} />
        </button>

        <button
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:bg-white ${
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

        <div className="absolute inset-x-3 bottom-3 flex justify-center gap-2 opacity-0 transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
          <span className="rounded-full bg-white/95 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-black shadow-sm">
            View Details
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            {product.category}
          </p>
          <div className="flex items-center gap-1 text-xs font-semibold text-black">
            <Star className="fill-amber-400 text-amber-400" size={14} />
            <span>{product.rating ?? '4.9'}</span>
          </div>
        </div>

        <Link
          className="mt-2 min-h-12 font-display text-sm font-bold uppercase leading-5 tracking-[-0.01em] text-black transition hover:text-neutral-600 sm:text-base"
          to={`/products/${product.slug}`}
        >
          {product.name}
        </Link>

        {variants.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {variants.map((variant) => (
              <button
                aria-pressed={selectedVariant === variant}
                className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold transition ${
                  selectedVariant === variant
                    ? 'border-black bg-black text-white'
                    : 'border-neutral-300 bg-white text-neutral-700 hover:border-black'
                }`}
                key={variant}
                onClick={() => setSelectedVariant(variant)}
                type="button"
              >
                {variant}
              </button>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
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
            <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-emerald-700">
              {discountPercent}% off
            </span>
          )}
        </div>

        <button
          className={`mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition ${
            added ? 'bg-emerald-700' : 'bg-black hover:bg-neutral-800'
          }`}
          onClick={handleQuickAdd}
          type="button"
        >
          {added ? <Check size={16} /> : <ShoppingBag size={16} />}
          {added ? 'Added To Bag' : 'Add To Bag'}
        </button>
      </div>
    </article>

    {quickViewOpen && (
      <div
        aria-labelledby={`quick-view-title-${product.id}`}
        aria-modal="true"
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        onClick={() => setQuickViewOpen(false)}
        role="dialog"
      >
        <div
          className="relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl lg:grid-cols-[1fr_1fr]"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-black transition hover:bg-neutral-100"
            onClick={() => setQuickViewOpen(false)}
            type="button"
          >
            <X size={20} />
          </button>

          <div className="min-h-[320px] bg-[#f4f4f4] lg:min-h-[580px]">
            <img
              alt={product.name}
              className="h-full w-full object-cover"
              src={product.image}
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
              {product.category}
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl"
              id={`quick-view-title-${product.id}`}
            >
              {product.name}
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <span className="text-xl font-bold text-black">
                {product.pricePrefix ? `${product.pricePrefix} ` : ''}
                {formatPrice(product.price)}
              </span>
              {product.compareAt > product.price && (
                <del className="text-sm text-neutral-400">
                  {formatPrice(product.compareAt)}
                </del>
              )}
            </div>

            <p className="mt-5 text-sm leading-6 text-neutral-600">
              {product.description}
            </p>

            {variants.length > 1 && (
              <div className="mt-6">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                  Choose Variant
                </p>
                <div className="flex flex-wrap gap-2">
                  {variants.map((variant) => (
                    <button
                      aria-pressed={selectedVariant === variant}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        selectedVariant === variant
                          ? 'border-black bg-black text-white'
                          : 'border-neutral-300 bg-white text-neutral-700 hover:border-black'
                      }`}
                      key={variant}
                      onClick={() => setSelectedVariant(variant)}
                      type="button"
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                className={`flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-[0.12em] text-white transition ${
                  added ? 'bg-emerald-700' : 'bg-black hover:bg-neutral-800'
                }`}
                onClick={handleModalAdd}
                type="button"
              >
                {added ? <Check size={16} /> : <ShoppingBag size={16} />}
                {added ? 'Added To Bag' : 'Add To Bag'}
              </button>
              <Link
                className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-black px-6 text-xs font-bold uppercase tracking-[0.12em] text-black transition hover:bg-black hover:text-white"
                onClick={() => setQuickViewOpen(false)}
                to={`/products/${product.slug}`}
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  )
}

export default ProductCard
