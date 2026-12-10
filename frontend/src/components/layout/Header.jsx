import { useState } from 'react'
import useCart from '../../hooks/useCart.js'

function Header() {
  const { items } = useCart()
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="relative z-20 border-b border-[#e9e5db] bg-[#fbfaf6]">
      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <button aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label="Toggle menu" className="inline-flex h-10 w-10 items-center justify-center text-[#20372f] md:hidden" onClick={() => setMenuOpen(!menuOpen)} type="button">
          <span aria-hidden="true" className="text-2xl leading-none">{menuOpen ? '×' : '☰'}</span>
        </button>
        <a className="shrink-0 font-serif text-[25px] tracking-[-0.06em] text-[#1c2b25] sm:text-[29px]" href="/" aria-label="AromaPro home">
          aroma<span className="ml-1 font-sans text-[11px] font-semibold tracking-[0.22em] text-[#66796a]">PRO</span>
        </a>
        <nav id="primary-navigation" aria-label="Main navigation" className={`${menuOpen ? 'absolute left-0 right-0 top-full flex border-b border-[#e9e5db] bg-[#fbfaf6] px-6 pb-6 pt-3 shadow-lg' : 'hidden'} z-30 flex-col gap-5 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          <a className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#24352d] transition hover:text-[#987e51]" href="/shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#24352d] transition hover:text-[#987e51]" href="/shop?category=fragrance-oils" onClick={() => setMenuOpen(false)}>Fragrance oils</a>
          <a className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#24352d] transition hover:text-[#987e51]" href="/shop?category=diffusers" onClick={() => setMenuOpen(false)}>Diffusers</a>
          <a className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#24352d] transition hover:text-[#987e51]" href="/shop?category=commercial-scenting" onClick={() => setMenuOpen(false)}>Commercial scenting</a>
        </nav>
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <button aria-expanded={searchOpen} aria-controls="store-search-panel" aria-label="Search products" className="flex h-10 w-8 items-center justify-center text-[#24352d] transition hover:text-[#987e51]" onClick={() => setSearchOpen(!searchOpen)} type="button">
            <svg aria-hidden="true" className="h-[19px] w-[19px] fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.4" /><path d="m16 16 4.2 4.2" /></svg>
          </button>
          <a className="hidden h-10 w-8 items-center justify-center text-[#24352d] transition hover:text-[#987e51] sm:flex" href="/wishlist" aria-label="Wishlist">
            <svg aria-hidden="true" className="h-[20px] w-[20px] fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M20.2 8.8c0 5.2-8.2 10.1-8.2 10.1S3.8 14 3.8 8.8a4.4 4.4 0 0 1 8.2-2.2 4.4 4.4 0 0 1 8.2 2.2Z" /></svg>
          </a>
          <a className="flex h-10 items-center justify-center gap-1.5 text-[#24352d] transition hover:text-[#987e51]" href="https://aromapro.com.au/account/login" aria-label="Account" rel="noreferrer" target="_blank" title="Account">
            <svg aria-hidden="true" className="h-[19px] w-[19px] fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" /><path d="M4.8 20c.7-3.1 3.3-5 7.2-5s6.5 1.9 7.2 5" /></svg>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.12em] lg:inline">Account</span>
          </a>
          <a className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#24352d] transition hover:text-[#987e51]" href="/cart" aria-label={`Bag, ${itemCount} items`}>
            <svg aria-hidden="true" className="h-[19px] w-[19px] fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>
            <span className="hidden sm:inline">Bag</span><span className="text-[#738175]">({itemCount})</span>
          </a>
        </div>
      </div>
      {searchOpen && (
        <form action="/shop" className="absolute left-0 right-0 top-full z-40 flex gap-3 border-t border-[#e9e5db] bg-[#fbfaf6] px-5 py-5 shadow-lg sm:px-8 lg:px-12" id="store-search-panel" role="search">
          <label className="sr-only" htmlFor="store-search">Search products</label>
          <input autoFocus className="min-w-0 flex-1 border-b border-[#a5ada3] bg-transparent py-2 text-sm text-[#20372f] outline-none placeholder:text-[#778078] focus:border-[#20372f]" id="store-search" name="query" placeholder="Search fragrance, diffusers…" type="search" />
          <button className="bg-[#1e3b32] px-6 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#315c4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c4d]" type="submit">Search</button>
        </form>
      )}
    </header>
  )
}

export default Header
