import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

function Footer() {
  const [subscribed, setSubscribed] = useState(false)
  const [email, setEmail] = useState('')

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-360 gap-10 px-4 py-14 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-12 lg:px-12 lg:py-16">
        <div>
          <Link
            className="font-display text-2xl font-bold uppercase tracking-[-0.04em] text-white"
            to="/"
          >
            AROMA<span className="ml-0.5 font-medium text-neutral-400">PRO</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-neutral-400">
            Waterless cold-air scenting engineered for modern homes, studios, and commercial spaces across Australia.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-300">
            <a className="border border-neutral-700 px-3 py-1.5 transition hover:border-white hover:text-white" href="https://instagram.com" rel="noreferrer" target="_blank">Instagram</a>
            <a className="border border-neutral-700 px-3 py-1.5 transition hover:border-white hover:text-white" href="https://facebook.com" rel="noreferrer" target="_blank">Facebook</a>
            <a className="border border-neutral-700 px-3 py-1.5 transition hover:border-white hover:text-white" href="https://youtube.com" rel="noreferrer" target="_blank">YouTube</a>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">Shop</h2>
          <ul className="flex flex-col gap-2.5 text-sm text-neutral-200">
            <li><Link className="transition hover:text-white hover:underline" to="/new-drops">New Drops</Link></li>
            <li><Link className="transition hover:text-white hover:underline" to="/diffusers">Diffusers</Link></li>
            <li><Link className="transition hover:text-white hover:underline" to="/fragrance-oils">Fragrance Oils</Link></li>
            <li><Link className="transition hover:text-white hover:underline" to="/commercial">Commercial Scenting</Link></li>
            <li><Link className="transition hover:text-white hover:underline" to="/products/mini-pro">Mini-Pro Portable</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">Info & Support</h2>
          <ul className="flex flex-col gap-2.5 text-sm text-neutral-200">
            <li><Link className="transition hover:text-white hover:underline" to="/about">About Us</Link></li>
            <li><Link className="transition hover:text-white hover:underline" to="/wholesale">Wholesale</Link></li>
            <li><Link className="transition hover:text-white hover:underline" to="/contact">Contact Us</Link></li>
            <li><Link className="transition hover:text-white hover:underline" to="/wishlist">Wishlist</Link></li>
            <li><Link className="transition hover:text-white hover:underline" to="/cart">Shopping Bag</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">Join the AromaPro Fam</h2>
          <p className="text-sm text-neutral-400">
            Be the first to know about new fragrance drops, exclusive offers, and limited editions.
          </p>
          <form
            className="mt-4 flex border border-neutral-700 bg-neutral-950"
            onSubmit={(event) => {
              event.preventDefault()
              setSubscribed(true)
              setEmail('')
            }}
          >
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input
              className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-sm text-white outline-none placeholder:text-neutral-500"
              id="newsletter-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              type="email"
              value={email}
            />
            <button
              aria-label="Subscribe"
              className="flex items-center justify-center bg-white px-4 text-black transition hover:bg-neutral-200"
              type="submit"
            >
              <ArrowRight size={18} />
            </button>
          </form>
          {subscribed && (
            <p className="mt-2.5 text-xs font-medium text-emerald-400" role="status">
              Welcome to the club. Watch your inbox for our next drop.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-360 flex-col gap-3 px-4 py-5 text-[11px] uppercase tracking-[0.14em] text-neutral-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <span>© {new Date().getFullYear()} AromaPro Australia. All rights reserved.</span>
          <span>Prices in AUD · Waterless Cold-Air Scenting</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
