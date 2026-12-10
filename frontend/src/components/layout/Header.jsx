import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import useCart from '../../hooks/useCart.js'
import useWishlist from '../../hooks/useWishlist.js'

const navLinks = [
  { label: 'New Drops', to: '/new-drops' },
  { label: 'Diffusers', to: '/diffusers' },
  { label: 'Fragrance Oils', to: '/fragrance-oils' },
  { label: 'Commercial', to: '/commercial' },
  { label: 'Contact', to: '/contact' },
]

function Header() {
  const { items } = useCart()
  const { items: wishlistItems } = useWishlist()
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  function handleSearchSubmit(event) {
    event.preventDefault()
    const trimmed = searchQuery.trim()
    navigate(trimmed ? `/shop?query=${encodeURIComponent(trimmed)}` : '/shop')
    setSearchOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-360 items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3 lg:hidden">
          <button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center text-black transition hover:bg-neutral-100"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <Link
          aria-label="AromaPro home"
          className="font-display text-xl font-bold uppercase tracking-[-0.04em] text-black sm:text-2xl"
          to="/"
        >
          AROMA<span className="ml-0.5 font-medium text-neutral-500">PRO</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              className="relative py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-neutral-900 transition after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full"
              key={link.label}
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            aria-controls="store-search-panel"
            aria-expanded={searchOpen}
            aria-label="Search products"
            className="flex h-10 w-10 items-center justify-center text-black transition hover:bg-neutral-100"
            onClick={() => setSearchOpen(!searchOpen)}
            type="button"
          >
            <Search size={19} strokeWidth={1.8} />
          </button>

          <Link
            aria-label={`Wishlist, ${wishlistItems.length} items`}
            className="relative hidden h-10 w-10 items-center justify-center text-black transition hover:bg-neutral-100 sm:flex"
            to="/wishlist"
          >
            <Heart size={19} strokeWidth={1.8} />
            {wishlistItems.length > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center bg-black px-1 text-[9px] font-bold text-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <a
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center text-black transition hover:bg-neutral-100 sm:flex"
            href="https://aromapro.com.au/account/login"
            rel="noreferrer"
            target="_blank"
            title="Account"
          >
            <User size={19} strokeWidth={1.8} />
          </a>

          <Link
            aria-label={`Bag, ${itemCount} items`}
            className="relative flex h-10 items-center gap-1.5 px-2.5 text-black transition hover:bg-neutral-100"
            to="/cart"
          >
            <ShoppingBag size={19} strokeWidth={1.8} />
            <span className="text-[11px] font-bold uppercase tracking-[0.08em]">
              ({itemCount})
            </span>
          </Link>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-white px-5 py-4 lg:hidden"
          id="primary-navigation"
        >
          <div className="flex flex-col divide-y divide-neutral-100">
            {navLinks.map((link) => (
              <Link
                className="py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:text-neutral-600"
                key={link.label}
                onClick={() => setMenuOpen(false)}
                to={link.to}
              >
                {link.label}
              </Link>
            ))}
            <Link
              className="py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:text-neutral-600"
              onClick={() => setMenuOpen(false)}
              to="/wishlist"
            >
              Wishlist ({wishlistItems.length})
            </Link>
          </div>
        </nav>
      )}

      {searchOpen && (
        <form
          className="border-t border-neutral-200 bg-neutral-50 px-4 py-4 sm:px-8 lg:px-12"
          id="store-search-panel"
          onSubmit={handleSearchSubmit}
          role="search"
        >
          <div className="mx-auto flex max-w-360 gap-3">
            <label className="sr-only" htmlFor="store-search">Search products</label>
            <input
              autoFocus
              className="min-w-0 flex-1 border border-neutral-300 bg-white px-4 py-2.5 text-sm text-black outline-none placeholder:text-neutral-400 focus:border-black"
              id="store-search"
              name="query"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search diffusers, fragrance oils, commercial..."
              type="search"
              value={searchQuery}
            />
            <button
              className="bg-black px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              type="submit"
            >
              Search
            </button>
          </div>
        </form>
      )}
    </header>
  )
}

export default Header
