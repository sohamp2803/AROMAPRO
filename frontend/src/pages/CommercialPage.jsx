import { Link } from 'react-router'
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react'
import ProductCard from '../components/product/ProductCard.jsx'
import { images } from '../data/products.js'
import { useProducts } from '../context/siteDataContext.js'

const industries = [
  'Luxury Hotels & Lobbies',
  'Retail Flagship Stores',
  'Corporate Offices & Lounges',
  'Gyms, Spas & Wellness Studios',
]

function CommercialPage() {
  const products = useProducts()
  const commercialUnits = products.filter(
    (item) => item.categorySlug === 'commercial-scenting',
  )

  return (
    <main className="min-h-[65vh] bg-white">
      <section className="relative isolate overflow-hidden bg-black px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-12">
        <img
          alt="Hotel lobby with commercial scenting"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
          src={images.hero}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />

        <div className="mx-auto max-w-360">
          <span className="inline-flex items-center gap-2 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
            <Building2 size={12} />
            03 · Commercial Scenting
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Scent Marketing For High-Impact Spaces
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-200 sm:text-base">
            HVAC-connected and standalone large-area diffusers engineered for continuous, programmable commercial scenting.
          </p>

          <div className="mt-6 grid max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
            {industries.map((item) => (
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-200" key={item}>
                <CheckCircle2 className="shrink-0 text-white" size={14} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <Link
            className="mt-8 inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
            to="/contact"
          >
            Book A Consultation <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-360 px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
          <span>{commercialUnits.length} Commercial Systems</span>
          <span>Prices in AUD</span>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {commercialUnits.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default CommercialPage
