import { Link } from 'react-router'
import ProductCard from '../components/product/ProductCard.jsx'
import { products } from '../data/products.js'
import useWishlist from '../hooks/useWishlist.js'

const recommendedProducts = products.slice(0, 4)

function WishlistPage() {
  const { items } = useWishlist()

  return (
    <main className="mx-auto min-h-[65vh] max-w-360 bg-white px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
      <div className="mb-8 border-b border-neutral-200 pb-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
          Saved Items
        </p>
        <h1 className="mt-1 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-black sm:text-5xl">
          Your Wishlist <span className="text-lg font-medium text-neutral-500">({items.length})</span>
        </h1>
      </div>

      {items.length ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div>
          <div className="mb-12 flex flex-col items-center justify-center border border-neutral-200 bg-neutral-50 px-6 py-12 text-center">
            <h2 className="font-display text-2xl font-bold uppercase text-black sm:text-3xl">
              Your wishlist is empty.
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Tap the heart icon on any diffuser or fragrance oil below to save it here.
            </p>
            <Link
              className="mt-6 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              to="/shop"
            >
              Explore Full Collection
            </Link>
          </div>

          <section>
            <div className="mb-6 flex items-end justify-between border-b border-neutral-200 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                  Popular Picks
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-black">
                  Recommended Diffusers &amp; Oils
                </h2>
              </div>
              <Link
                className="text-xs font-bold uppercase tracking-[0.14em] text-black underline underline-offset-4 hover:text-neutral-600"
                to="/shop"
              >
                Shop All
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
              {recommendedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </div>
      )}
    </main>
  )
}

export default WishlistPage
