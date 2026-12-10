import ProductCard from '../components/product/ProductCard.jsx'
import useWishlist from '../hooks/useWishlist.js'

function WishlistPage() {
  const { items } = useWishlist()

  return (
    <main className="mx-auto min-h-[50vh] max-w-7xl px-5 py-10">
      <h1 className="mb-7 text-3xl font-black">Your wishlist</h1>
      {items.length ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="text-neutral-600">Your wishlist is empty.</p>
      )}
    </main>
  )
}

export default WishlistPage
