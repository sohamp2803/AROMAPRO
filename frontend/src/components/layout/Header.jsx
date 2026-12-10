import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Heart, Menu, Search, X } from 'lucide-react'
import useCart from '../../hooks/useCart.js'
import useWishlist from '../../hooks/useWishlist.js'

const navLinks = [
  { label: 'New Drops', to: '/new-drops' },
  { label: 'Diffusers', to: '/diffusers' },
  { label: 'Fragrance Oils', to: '/fragrance-oils' },
  { label: 'Commercial', to: '/commercial' },
  { label: 'Contact', to: '/contact' },
]

function UserIcon() {
  return (
    <svg width="21" height="22" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8.49968 9.009C11.0421 9.009 13.1078 6.988 13.1078 4.5045C13.1078 2.021 11.0421 0 8.49968 0C5.95723 0 3.8916 2.0192 3.8916 4.5045C3.8916 6.9898 5.95907 9.009 8.49968 9.009ZM8.49968 1.40372C10.2487 1.40372 11.6699 2.79484 11.6699 4.5027C11.6699 6.21056 10.2468 7.60168 8.49968 7.60168C6.75255 7.60168 5.32944 6.21056 5.32944 4.5027C5.32944 2.79484 6.75255 1.40372 8.49968 1.40372Z"
        fill="currentColor"
      />
      <path
        d="M8.5 9.68926C3.8146 9.68926 0 13.4181 0 18H1.43784C1.43784 14.192 4.6044 11.0966 8.5 11.0966C12.3956 11.0966 15.5622 14.192 15.5622 18H17C17 13.4199 13.1854 9.69106 8.5 9.69106V9.68926Z"
        fill="currentColor"
      />
    </svg>
  )
}

function StoreIcon() {
  return (
    <svg
      width="25"
      height="25"
      viewBox="6 6 52 52"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth="3"
      stroke="currentColor"
      fill="none"
    >
      <path d="M52,27.18V52.76a2.92,2.92,0,0,1-3,2.84H15a2.92,2.92,0,0,1-3-2.84V27.17" />
      <polyline points="26.26 55.52 26.26 38.45 37.84 38.45 37.84 55.52" />
      <path d="M8.44,19.18s-1.1,7.76,6.45,8.94a7.17,7.17,0,0,0,6.1-2A7.43,7.43,0,0,0,32,26a7.4,7.4,0,0,0,5,2.49,11.82,11.82,0,0,0,5.9-2.15,6.66,6.66,0,0,0,4.67,2.15,8,8,0,0,0,7.93-9.3L50.78,9.05a1,1,0,0,0-.94-.65H14a1,1,0,0,0-.94.66Z" />
      <line x1="8.44" y1="19.18" x2="55.54" y2="19.18" />
      <line x1="21.04" y1="19.18" x2="21.04" y2="8.4" />
      <line x1="32.05" y1="19.18" x2="32.05" y2="8.4" />
      <line x1="43.01" y1="19.18" x2="43.01" y2="8.4" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg width="23" height="22" viewBox="0 0 21 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.0995 20H4.89828C3.65924 20 2.58102 19.1502 2.28655 17.9403L0.0734934 8.8974C-0.11678 8.09085 0.0666979 7.24101 0.574094 6.58711C1.08375 5.93549 1.8607 5.55044 2.68522 5.54589H5.79755C5.31054 -1.85205 15.6895 -1.84521 15.2002 5.54589C16.3758 5.54589 17.4427 5.54589 18.3126 5.54589C19.1371 5.55272 19.914 5.93549 20.4237 6.58939C20.9333 7.24101 21.1168 8.09313 20.9265 8.89968L18.7135 17.9403C18.419 19.1502 17.3408 20.0023 16.1018 20H16.0995ZM2.68522 6.96988C2.29335 6.97216 1.92639 7.15443 1.68402 7.46201C1.44391 7.77187 1.35557 8.17287 1.44618 8.55564L3.65924 17.5963C3.79741 18.1704 4.30934 18.5737 4.89602 18.5714H16.0972C16.6839 18.5714 17.1958 18.1682 17.334 17.5963L19.5471 8.55564C19.6377 8.17287 19.5493 7.7696 19.3092 7.46201C19.0669 7.15215 18.6999 6.96988 18.3103 6.9676C16.1788 6.9676 12.8671 6.9676 9.66871 6.9676H2.68522V6.96988ZM7.21327 5.54589C9.28137 5.54589 11.7708 5.54589 13.7845 5.54589C14.2851 0.027626 6.71041 0.0299044 7.21327 5.54589Z" />
    </svg>
  )
}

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
    <header className="sticky top-0 z-50 border-b border-white/15 bg-black/50 text-white backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-16 max-w-360 items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2 lg:hidden">
          <button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center text-white transition hover:opacity-70"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>

        <Link
          aria-label="AromaPro home"
          className="font-display text-xl font-bold uppercase tracking-[-0.04em] text-white sm:text-2xl"
          to="/"
        >
          AROMA<span className="ml-0.5 font-medium text-neutral-300">PRO</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              className="relative py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all hover:after:w-full"
              key={link.label}
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3.5">
          <button
            aria-controls="store-search-panel"
            aria-expanded={searchOpen}
            aria-label="Search products"
            className="flex h-11 w-10 items-center justify-center text-white transition hover:opacity-70"
            onClick={() => setSearchOpen(!searchOpen)}
            type="button"
          >
            <Search size={22} strokeWidth={1.8} />
          </button>

          <Link
            aria-label="Account"
            className="hidden h-11 w-10 items-center justify-center text-white transition hover:opacity-70 sm:flex"
            title="Account"
            to="/login"
          >
            <UserIcon />
          </Link>

          <Link
            aria-label={`Wishlist, ${wishlistItems.length} items`}
            className="relative hidden h-11 w-10 items-center justify-center text-white transition hover:opacity-70 sm:flex"
            to="/wishlist"
          >
            <Heart size={23} strokeWidth={1.8} />
            {wishlistItems.length > 0 && (
              <span className="absolute -right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-black">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link
            aria-label="Shop all products"
            className="hidden h-11 w-10 items-center justify-center text-white transition hover:opacity-70 sm:flex"
            to="/shop"
            title="Shop"
          >
            <StoreIcon />
          </Link>

          <Link
            aria-label={`Bag, ${itemCount} items`}
            className="relative flex h-11 w-10 items-center justify-center text-white transition hover:opacity-70"
            to="/cart"
          >
            <BagIcon />
            <span className="absolute -right-1 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-black shadow-xs">
              {itemCount}
            </span>
          </Link>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-black/85 px-5 py-4 text-white backdrop-blur-xl lg:hidden"
          id="primary-navigation"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {navLinks.map((link) => (
              <Link
                className="py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:text-neutral-300"
                key={link.label}
                onClick={() => setMenuOpen(false)}
                to={link.to}
              >
                {link.label}
              </Link>
            ))}
            <Link
              className="py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:text-neutral-300"
              onClick={() => setMenuOpen(false)}
              to="/login"
            >
              Sign In / Account
            </Link>
            <Link
              className="py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:text-neutral-300"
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
          className="border-t border-white/15 bg-black/85 px-4 py-4 backdrop-blur-xl sm:px-8 lg:px-12"
          id="store-search-panel"
          onSubmit={handleSearchSubmit}
          role="search"
        >
          <div className="mx-auto flex max-w-360 gap-3">
            <label className="sr-only" htmlFor="store-search">Search products</label>
            <input
              autoFocus
              className="min-w-0 flex-1 border border-white/30 bg-white/10 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-300 focus:border-white"
              id="store-search"
              name="query"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search diffusers, fragrance oils, commercial..."
              type="search"
              value={searchQuery}
            />
            <button
              className="bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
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
