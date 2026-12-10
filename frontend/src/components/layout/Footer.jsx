
import { useState } from 'react'

function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="bg-[#19382f] text-[#f4f0e7]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[1.2fr_1.2fr_1fr] lg:gap-20 lg:px-14 lg:py-20">
        <div>
          <a className="font-serif text-[32px] tracking-[-0.06em] text-[#fbfaf6]" href="/">aroma<span className="ml-1 font-sans text-[11px] font-semibold tracking-[0.22em] text-[#c5bd9d]">PRO</span></a>
          <p className="mt-4 max-w-xs font-serif text-2xl leading-snug text-[#ded9ca]">Make room for a feeling.</p>
          <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-[#bdc6b8]">AromaPro Australia</p>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col items-start gap-3">
            <h2 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c5bd9d]">Explore</h2>
            <a className="text-sm text-[#f4f0e7] transition hover:text-white" href="/shop">Shop all</a>
            <a className="text-sm text-[#f4f0e7] transition hover:text-white" href="/shop?category=diffusers">Diffusers</a>
            <a className="text-sm text-[#f4f0e7] transition hover:text-white" href="/shop?category=fragrance-oils">Fragrance oils</a>
          </div>
          <div className="flex flex-col items-start gap-3">
            <h2 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c5bd9d]">Discover</h2>
            <a className="text-sm text-[#f4f0e7] transition hover:text-white" href="/shop?category=commercial-scenting">Commercial scenting</a>
            <a className="text-sm text-[#f4f0e7] transition hover:text-white" href="/wishlist">Wishlist</a>
            <a className="text-sm text-[#f4f0e7] transition hover:text-white" href="/cart">Your bag</a>
            <a className="text-sm text-[#f4f0e7] transition hover:text-white" href="https://aromapro.com.au/pages/about-aromapro" rel="noreferrer" target="_blank">About AromaPro</a>
            <a className="text-sm text-[#f4f0e7] transition hover:text-white" href="https://aromapro.com.au/pages/contact-us" rel="noreferrer" target="_blank">Contact</a>
          </div>
        </div>
        <form onSubmit={(event) => { event.preventDefault(); setSubscribed(true) }}>
          <label className="font-serif text-2xl" htmlFor="newsletter-email">A little more atmosphere.</label>
          <p className="mt-2 text-sm text-[#c4cbbf]">Notes on fragrance, spaces and new arrivals.</p>
          <div className="mt-5 flex border-b border-[#8c9a8b]">
            <input aria-label="Email address" className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-[#c4cbbf] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c5bd9d]" id="newsletter-email" placeholder="Your email address" required type="email" />
            <button aria-label="Subscribe" className="px-3 text-xl text-[#e2d7b6] transition hover:text-white focus-visible:outline-2 focus-visible:outline-[#e2d7b6]" type="submit">→</button>
          </div>
          {subscribed && <p className="mt-3 text-sm text-[#e2d7b6]" role="status">Thank you for joining us.</p>}
        </form>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 border-t border-white/15 px-6 py-5 text-[10px] uppercase tracking-[0.13em] text-[#c4cbbf] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <span>© {new Date().getFullYear()} AromaPro Australia</span><span>Fragrance for considered spaces · Prices in AUD</span>
      </div>
    </footer>
  )
}

export default Footer
