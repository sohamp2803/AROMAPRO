import useCart from '../../hooks/useCart.js'

function Header() {
  const { items } = useCart()
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5">
        <a className="text-2xl font-black tracking-[0.2em]" href="/">
          AROMA
        </a>
        <nav aria-label="Main navigation" className="hidden gap-6 text-sm font-medium md:flex">
          <a className="hover:text-neutral-500" href="/shop">Shop all</a>
          <a className="hover:text-neutral-500" href="/shop?category=oversized-tees">Oversized tees</a>
          <a className="hover:text-neutral-500" href="/shop?category=hoodies">Hoodies</a>
        </nav>
        <div className="flex gap-4 text-sm font-medium">
          <a className="hover:text-neutral-500" href="/wishlist">Wishlist</a>
          <a className="hover:text-neutral-500" href="/cart" aria-label={`Cart, ${itemCount} items`}>
            Bag ({itemCount})
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
