import { Link } from 'react-router'
import ProductCard from '../components/product/ProductCard.jsx'
import useWishlist from '../hooks/useWishlist.js'

function WishlistPage() {
  const { items } = useWishlist()

  return (
    <main className="mx-auto min-h-[65vh] max-w-360 bg-white px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-neutral-200 pb-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            Saved Items
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-black sm:text-5xl">
            Your Wishlist
          </h1>
        </div>
        {items.length > 0 && (
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            {items.length} {items.length === 1 ? 'Item' : 'Items'} Saved
          </p>
        )}
      </div>

      {items.length ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center">
          <h2 className="font-display text-3xl font-bold uppercase text-black">
            Your wishlist is empty.
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Save your favourite diffusers and fragrance oils here.
          </p>
          <Link
            className="mt-6 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
            to="/shop"
          >
            Explore Collection
          </Link>
        </div>
      )}
    </main>
  )
}

export default WishlistPage
