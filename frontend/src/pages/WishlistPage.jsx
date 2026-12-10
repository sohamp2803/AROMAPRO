import ProductCard from '../components/product/ProductCard.jsx'
import useWishlist from '../hooks/useWishlist.js'

function WishlistPage() {
  const { items } = useWishlist()

  return (
    <main className="mx-auto min-h-[65vh] max-w-[1440px] bg-[#fbfaf6] px-5 py-10 sm:px-10 sm:py-14 lg:px-14">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#778674]">AromaPro</p>
      <h1 className="mb-8 font-serif text-5xl tracking-[-0.045em] text-[#1e3028] sm:mb-12 sm:text-6xl">Your wishlist</h1>
      {items.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="flex min-h-[300px] flex-col items-center justify-center border-t border-[#e7e4dc] px-6 text-center">
          <span aria-hidden="true" className="font-serif text-3xl text-[#a28d60]">♡</span>
          <h2 className="mt-4 font-serif text-3xl text-[#1e3028]">Keep the things you love close.</h2>
          <p className="mt-2 text-sm text-[#68746a]">Your wishlist is empty for now.</p>
          <a className="mt-6 bg-[#1e3b32] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#315c4d]" href="/shop">Explore the collection</a>
        </div>
      )}
    </main>
  )
}

export default WishlistPage
