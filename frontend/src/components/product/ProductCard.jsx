
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  Check,
  Eye,
  Heart,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react'

import useCart from '../../hooks/useCart.js'
import useWishlist from '../../hooks/useWishlist.js'
import { formatPrice } from '../../utils/formatPrice.js'

function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const [added, setAdded] = useState(false)
  const [quickViewOpen, setQuickViewOpen] = useState(false)

  // Available variants
  const variants = product.variants?.length
    ? product.variants
    : product.sizes || []

  // Selected variant
  const [selectedVariant, setSelectedVariant] = useState(
    variants[0] || ''
  )

  // Reset selected variant when product changes
  useEffect(() => {
    setSelectedVariant(variants[0] || '')
  }, [product.id])

  // Selected variant details
  const selectedVariantData =
    product.variantDetails?.[selectedVariant]

  // Dynamic image and price
  const currentImage =
    selectedVariantData?.image || product.image

  const currentPrice =
    selectedVariantData?.price ?? product.price

  const currentCompareAt =
    selectedVariantData?.compareAt ?? product.compareAt

  // Wishlist
  const wishlisted = isWishlisted(product.id)

  // Added message timer
  useEffect(() => {
    if (!added) return undefined

    const timer = window.setTimeout(() => {
      setAdded(false)
    }, 1500)

    return () => window.clearTimeout(timer)
  }, [added])

  // Dynamic discount
  const discountPercent =
    currentCompareAt && currentCompareAt > currentPrice
      ? Math.round(
          ((currentCompareAt - currentPrice) / currentCompareAt) *
            100
        )
      : 0

  // Product with selected variant
  function getSelectedProduct() {
    return {
      ...product,
      image: currentImage,
      price: currentPrice,
      compareAt: currentCompareAt,
      selectedVariant,
    }
  }

  // Add to cart
  function handleQuickAdd() {
    addItem(getSelectedProduct(), selectedVariant)

    setAdded(true)

    window.setTimeout(() => {
      navigate('/cart')
    }, 350)
  }

  function handleModalAdd() {
    addItem(getSelectedProduct(), selectedVariant)
    setAdded(true)
  }

  return (
    <>
      {/* Product Card */}
      <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[26px] border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">

        {/* Product Image */}
        <div className="relative mx-3 mt-3 aspect-square shrink-0 overflow-hidden rounded-[22px] bg-[#f5f4f2]">

          <Link
            aria-label={`View ${product.name}`}
            className="block h-full w-full"
            to={`/products/${product.slug}`}
          >
            <img
              src={currentImage}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>

          {/* Discount Badge */}
          {discountPercent > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-white">
              Save {discountPercent}%
            </span>
          )}

          {/* Wishlist */}
          <button
            type="button"
            aria-label={
              wishlisted
                ? 'Remove from wishlist'
                : 'Add to wishlist'
            }
            aria-pressed={wishlisted}
            onClick={() => toggleWishlist(product)}
            className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-105 ${
              wishlisted ? 'text-rose-600' : 'text-black'
            }`}
          >
            <Heart
              size={18}
              strokeWidth={1.8}
              className={wishlisted ? 'fill-rose-600' : ''}
            />
          </button>

          {/* Quick View */}
          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            onClick={() => setQuickViewOpen(true)}
            className="absolute right-3 top-[60px] z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-105 hover:bg-black hover:text-white"
          >
            <Eye size={18} strokeWidth={1.8} />
          </button>
        </div>

        {/* Product Details */}
        <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-5 sm:pb-5">

          {/* Category and Rating */}
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-500">
              {product.category}
            </p>

            <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-black">
              <Star
                size={15}
                className="fill-amber-400 text-amber-400"
              />
              <span>{product.rating ?? '4.9'}</span>
            </div>
          </div>

          {/* Product Name */}
          <Link
            to={`/products/${product.slug}`}
            className="mt-3 line-clamp-2 min-h-[48px] text-[16px] font-semibold leading-6 tracking-tight text-black transition hover:text-neutral-600"
          >
            {product.name}
          </Link>

          {/* Product Variants */}
          <div className="mt-2 flex min-h-[38px] flex-wrap content-start items-start gap-2">
            {variants.length > 1 &&
              variants.map((variant) => (
                <button
                  key={variant}
                  type="button"
                  aria-pressed={selectedVariant === variant}
                  onClick={() => setSelectedVariant(variant)}
                  className={`rounded-full border px-3 py-1 text-[12px] font-medium transition ${
                    selectedVariant === variant
                      ? 'border-black bg-black text-white'
                      : 'border-neutral-200 bg-[#f5f4f2] text-neutral-600 hover:border-black'
                  }`}
                >
                  {variant}
                </button>
              ))}
          </div>

          {/* Dynamic Price */}
          <div className="mt-3 flex min-h-[48px] flex-wrap items-center gap-2 border-t border-neutral-100 pt-3">
            <span className="text-[19px] font-semibold text-black">
              {selectedVariantData
                ? ''
                : product.pricePrefix
                  ? `${product.pricePrefix} `
                  : ''}
              {formatPrice(currentPrice)}
            </span>

            {currentCompareAt > currentPrice && (
              <del className="text-sm text-neutral-400">
                {formatPrice(currentCompareAt)}
              </del>
            )}

            {discountPercent > 0 && (
              <span className="text-[11px] font-bold text-emerald-700">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Add To Bag */}
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`mt-auto flex h-[50px] min-h-[50px] w-full shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition ${
              added
                ? 'bg-emerald-700 text-white'
                : 'bg-[#080808] text-white hover:bg-neutral-800'
            }`}
          >
            {added ? <Check size={17} /> : <ShoppingBag size={17} />}
            {added ? 'Added To Bag' : 'Add To Bag'}
          </button>
        </div>
      </article>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`quick-view-title-${product.id}`}
          onClick={() => setQuickViewOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl lg:grid-cols-2"
          >
            {/* Close */}
            <button
              type="button"
              aria-label="Close quick view"
              onClick={() => setQuickViewOpen(false)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-black hover:bg-neutral-100"
            >
              <X size={20} />
            </button>

            {/* Dynamic Image */}
            <div className="min-h-[320px] bg-[#f5f4f2] lg:min-h-[580px]">
              <img
                src={currentImage}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-500">
                {product.category}
              </p>

              <h2
                id={`quick-view-title-${product.id}`}
                className="mt-3 text-3xl font-bold uppercase tracking-tight text-black"
              >
                {product.name}
              </h2>

              {/* Dynamic Price */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="text-xl font-bold text-black">
                  {selectedVariantData
                    ? ''
                    : product.pricePrefix
                      ? `${product.pricePrefix} `
                      : ''}
                  {formatPrice(currentPrice)}
                </span>

                {currentCompareAt > currentPrice && (
                  <del className="text-sm text-neutral-400">
                    {formatPrice(currentCompareAt)}
                  </del>
                )}

                {discountPercent > 0 && (
                  <span className="text-xs font-bold text-emerald-700">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              <p className="mt-5 text-sm leading-6 text-neutral-600">
                {product.description}
              </p>

              {/* Variants */}
              {variants.length > 1 && (
                <div className="mt-6">
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-wide text-neutral-500">
                    Choose Variant
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {variants.map((variant) => (
                      <button
                        key={variant}
                        type="button"
                        aria-pressed={selectedVariant === variant}
                        onClick={() => setSelectedVariant(variant)}
                        className={`rounded-full border px-4 py-2 text-xs font-semibold ${
                          selectedVariant === variant
                            ? 'border-black bg-black text-white'
                            : 'border-neutral-300 text-neutral-700 hover:border-black'
                        }`}
                      >
                        {variant}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleModalAdd}
                  className={`flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-xs font-bold uppercase text-white ${
                    added
                      ? 'bg-emerald-700'
                      : 'bg-black hover:bg-neutral-800'
                  }`}
                >
                  {added ? <Check size={16} /> : <ShoppingBag size={16} />}
                  {added ? 'Added To Bag' : 'Add To Bag'}
                </button>

                <Link
                  to={`/products/${product.slug}`}
                  onClick={() => setQuickViewOpen(false)}
                  className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-black px-6 text-xs font-bold uppercase text-black transition hover:bg-black hover:text-white"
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
