import { Link } from 'react-router'
import { Heart, Plus } from 'lucide-react'
import { images } from '../../data/products.js'
import { useProducts } from '../../context/siteDataContext.js'
import useCart from '../../hooks/useCart.js'
import useWishlist from '../../hooks/useWishlist.js'
import { formatPrice } from '../../utils/formatPrice.js'

function SignatureScentsSplit() {
  const products = useProducts()
  const fragranceBottles = products
    .filter((item) => item.categorySlug === 'fragrance-oils' && item.id !== 'oils-sample-kit')
    .slice(0, 8)
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  return (
    <section
      aria-label="Signature Fragrance Oils"
      className="border-y border-neutral-200 bg-white"
    >
      <div className="grid lg:grid-cols-2">
        {/* LEFT STICKY EDITORIAL PANEL */}
        <div className="relative isolate flex min-h-[420px] flex-col items-center justify-center overflow-hidden bg-black px-6 py-16 text-center text-white lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]">
          <img
            alt="AromaPro Signature Fragrance Oils"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50"
            loading="lazy"
            src={images.sampleKit}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-black/55"
          />

          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-300">
            Signature Oils
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.02em] sm:text-5xl">
            The Fragrance Edit
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-neutral-200">
            Eight pure, hotel-inspired fragrance oils crafted for waterless cold-air diffusion.
          </p>
          <Link
            className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-xs font-bold uppercase tracking-[0.12em] text-black transition hover:bg-neutral-200"
            to="/fragrance-oils"
          >
            Explore Collection
          </Link>
        </div>

        {/* RIGHT 2-COLUMN BOTTLE GRID */}
        <div className="grid grid-cols-2 border-t border-neutral-200 lg:border-l lg:border-t-0">
          {fragranceBottles.map((product, index) => {
            const wishlisted = isWishlisted(product.id)
            return (
              <article
                className="group relative flex flex-col justify-between border-b border-r border-neutral-200 bg-white p-4 even:border-r-0 sm:p-6"
                key={product.id}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-white">
                  {index < 2 && (
                    <span className="absolute left-0 top-0 z-10 bg-black px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white">
                      Bestseller
                    </span>
                  )}

                  <button
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    aria-pressed={wishlisted}
                    className={`absolute right-0 top-0 z-10 flex h-8 w-8 cursor-pointer items-center justify-center bg-white/90 transition hover:bg-white ${wishlisted ? 'text-rose-600' : 'text-black'}`}
                    onClick={() => toggleWishlist(product)}
                    type="button"
                  >
                    <Heart className={wishlisted ? 'fill-rose-600' : ''} size={15} strokeWidth={1.8} />
                  </button>

                  <Link
                    aria-label={`View ${product.name}`}
                    className="flex h-full w-full items-center justify-center p-4"
                    to={`/products/${product.slug}`}
                  >
                    <img
                      alt={product.name}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                      loading="lazy"
                      src={product.image}
                    />
                  </Link>

                  <button
                    className="absolute inset-x-0 bottom-0 z-10 flex translate-y-full cursor-pointer items-center justify-center gap-1.5 bg-black/90 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-transform duration-200 hover:bg-black group-hover:translate-y-0 focus-visible:translate-y-0"
                    onClick={() => addItem(product, product.sizes?.[0] ?? 'Standard')}
                    type="button"
                  >
                    <Plus size={13} />
                    Quick Add
                  </button>
                </div>

                <div className="pt-4">
                  <Link
                    className="block font-display text-xs font-bold uppercase tracking-[0.06em] text-black transition hover:text-neutral-600 sm:text-sm"
                    to={`/products/${product.slug}`}
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-[11px] text-neutral-500">
                    ★★★★★ <span className="ml-1">(4.9)</span>
                  </p>
                  <p className="mt-1 text-xs font-semibold text-neutral-800">
                    {product.pricePrefix ? `${product.pricePrefix} ` : ''}
                    {formatPrice(product.price)}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default SignatureScentsSplit
