import { useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Globe,
  Leaf,
  ShoppingBag,
} from 'lucide-react'
import { images } from '../data/products.js'

const heroHighlights = [
  {
    title: 'IFRA Certified',
    description: 'Pure hotel-inspired oils',
  },
  {
    title: 'Waterless Tech',
    description: 'Cold-air architectural diffusers',
  },
  {
    title: 'Dedicated Desk',
    description: 'Volume & trade account support',
  },
]

const opportunities = [
  {
    icon: ShoppingBag,
    title: 'Retailers',
    description:
      'Curated home, lifestyle, and luxury concept boutiques looking to stock high-margin cold-air diffusers and signature hotel oils.',
  },
  {
    icon: Building2,
    title: 'Hotels & Hospitality',
    description:
      'Five-star hotels, boutique resorts, and lounges creating memorable guest arrival rituals through lobby HVAC and suite scenting.',
  },
  {
    icon: Compass,
    title: 'Interior Designers',
    description:
      'Architects and interior studios integrating invisible olfactory signatures into turnkey residential and hospitality commissions.',
  },
  {
    icon: Leaf,
    title: 'Spas & Wellness',
    description:
      'Sanctuaries, clinics, and private wellness clubs crafting tranquil, residue-free botanical atmospheres across treatment suites.',
  },
  {
    icon: Briefcase,
    title: 'Commercial Businesses',
    description:
      'Executive offices, luxury automotive showrooms, and flagship spaces elevating brand recall and client dwell time.',
  },
  {
    icon: Globe,
    title: 'Distributors & Resellers',
    description:
      'Regional distribution partners expanding AROMAPRO hardware and fragrance collections across high-growth luxury markets.',
  },
]

const advantages = [
  {
    number: '01',
    title: 'Premium Fragrance Collections',
    description:
      'Pure, IFRA-compliant hotel-inspired fragrance oils crafted with layered top, heart, and base notes—zero water, heat, or dilution.',
  },
  {
    number: '02',
    title: 'Professional Scenting Solutions',
    description:
      'Precision cold-air nebulizing systems engineered for everything from intimate suites to 5,000+ sq. ft. HVAC commercial spaces.',
  },
  {
    number: '03',
    title: 'Dedicated Business Support',
    description:
      'Direct access to our trade specialists for coverage planning, fragrance pairing, staff onboarding, and priority replenishment.',
  },
  {
    number: '04',
    title: 'Flexible Trade Opportunities',
    description:
      'Structured volume tiers, tailored starter packs, and scalable wholesale terms built for boutiques and global hospitality groups alike.',
  },
  {
    number: '05',
    title: 'Premium Product Presentation',
    description:
      'Minimalist architectural hardware and refined luxury packaging designed to command attention on shelf and in client spaces.',
  },
]

const volumeOptions = [
  'Starter Pack (5–15 units)',
  'Boutique / Studio (15–50 units)',
  'Hospitality / Multi-Site (50–200 units)',
  'Enterprise / Distribution (200+ units)',
]

const initialFormState = {
  fullName: '',
  businessName: '',
  email: '',
  phone: '',
  country: '',
  businessType: '',
  website: '',
  orderVolume: '',
  message: '',
}

function WholesalePage() {
  const [formData, setFormData] = useState(initialFormState)
  const [submittedApplication, setSubmittedApplication] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  function handleSelectOpportunity(businessType) {
    setFormData((prev) => ({
      ...prev,
      businessType,
    }))
    const formSection = document.getElementById('wholesale-form')
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmittedApplication({
      fullName: formData.fullName.trim(),
      businessName: formData.businessName.trim(),
      email: formData.email.trim(),
      businessType: formData.businessType,
    })
    setFormData(initialFormState)
  }

  return (
    <main className="min-h-[65vh] bg-white text-black">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-black px-4 py-16 text-white sm:px-8 sm:py-24 lg:px-12">
        <img
          alt="AromaPro architectural cold-air scenting"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
          src={images.hero}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/95 via-black/75 to-black/40"
        />

        <div className="mx-auto max-w-360">
          <nav aria-label="Breadcrumb" className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">
            <Link className="transition hover:text-white" to="/">
              Home
            </Link>
            <span className="mx-2 text-neutral-600">/</span>
            <span className="text-white">Wholesale</span>
          </nav>

          <span className="mt-5 inline-flex items-center bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
            B2B &amp; Hospitality Program
          </span>

          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Wholesale &amp; Trade Partners
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-200 sm:text-base">
            Partner with AROMAPRO to bring architectural cold-air scenting systems and five-star hotel fragrance collections to your retail shelves, hospitality venues, and commercial spaces.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
              href="#wholesale-form"
            >
              Become A Trade Partner <ArrowRight size={15} />
            </a>
            <a
              className="inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white/10"
              href="#partnership-opportunities"
            >
              Explore Opportunities
            </a>
          </div>

          <div className="mt-12 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-3">
            {heroHighlights.map((item) => (
              <div key={item.title}>
                <p className="font-display text-base font-bold uppercase tracking-[-0.01em] text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-neutral-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP OPPORTUNITIES */}
      <section className="mx-auto max-w-360 px-4 py-14 sm:px-8 lg:px-12 lg:py-20" id="partnership-opportunities">
        <div className="mb-10 border-b border-neutral-200 pb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            Program Sectors
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
            Partnership Opportunities
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-600">
            Tailored wholesale terms, hardware configurations, and olfactory curation built for discerning commercial and retail partners.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((item) => {
            const Icon = item.icon
            return (
              <div
                className="flex flex-col justify-between border border-neutral-200 bg-white p-6 transition hover:border-black sm:p-7"
                key={item.title}
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center border border-neutral-200 bg-neutral-50 text-black">
                    <Icon size={18} strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-[-0.02em] text-black">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-neutral-600 sm:text-sm sm:leading-6">
                    {item.description}
                  </p>
                </div>

                <button
                  className="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-black underline-offset-4 transition hover:underline"
                  onClick={() => handleSelectOpportunity(item.title)}
                  type="button"
                >
                  Enquire Now <ArrowRight size={14} />
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* WHY PARTNER WITH AROMAPRO */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-14 sm:py-20">
        <div className="mx-auto grid max-w-360 gap-10 px-4 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14 lg:px-12">
          <div className="bg-black p-8 text-white sm:p-10 lg:sticky lg:top-24">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
              The AromaPro Advantage
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-[1.04] tracking-[-0.03em] sm:text-4xl">
              Why Partner With AROMAPRO
            </h2>
            <p className="mt-4 text-sm leading-6 text-neutral-300">
              Engineered hardware, luxury presentation, and dedicated B2B support designed to elevate your brand experience.
            </p>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200 bg-white">
            {advantages.map((item) => (
              <div className="flex items-start gap-5 p-6 sm:p-7" key={item.number}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-neutral-300 bg-neutral-50 text-xs font-bold uppercase tracking-[0.12em] text-black">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-[-0.02em] text-black">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-neutral-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHOLESALE ENQUIRY FORM */}
      <section className="mx-auto max-w-360 px-4 py-14 sm:px-8 lg:px-12 lg:py-20" id="wholesale-form">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
              Trade Application
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
              Wholesale Enquiry Form
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Complete the application below to receive our wholesale catalogue, trade pricing tiers, and sample kit eligibility. Our B2B team responds within 1 business day.
            </p>

            <div className="mt-8 space-y-5 border-t border-neutral-200 pt-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                  Trade Desk Email
                </p>
                <a
                  className="mt-1 inline-block text-sm font-bold text-black underline-offset-4 hover:underline"
                  href="mailto:hello@aromapro.com"
                >
                  hello@aromapro.com
                </a>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                  Response SLA
                </p>
                <p className="mt-1 text-sm font-bold text-black">
                  Within 24 Business Hours
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                  Program Scope
                </p>
                <p className="mt-1 text-sm font-bold text-black">
                  Retail, Hospitality, Design &amp; Distribution
                </p>
              </div>
            </div>
          </div>

          <div className="border border-neutral-200 bg-neutral-50 p-6 sm:p-10">
            {submittedApplication && (
              <div
                className="mb-6 flex items-start gap-3 border border-emerald-300 bg-emerald-50 p-4 text-emerald-950"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-700" size={18} />
                <div className="text-xs leading-5">
                  <p className="font-bold uppercase tracking-[0.08em]">
                    Wholesale Application Received
                  </p>
                  <p className="mt-1">
                    Thank you, {submittedApplication.fullName} ({submittedApplication.businessName}). Our trade desk has received your{' '}
                    <span className="font-semibold">{submittedApplication.businessType}</span> enquiry and will respond to{' '}
                    <span className="font-semibold">{submittedApplication.email}</span> within 24 business hours.
                  </p>
                </div>
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="wholesale-full-name"
                  >
                    Full Name *
                  </label>
                  <input
                    className="w-full border border-neutral-300 bg-white px-3.5 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                    id="wholesale-full-name"
                    name="fullName"
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    type="text"
                    value={formData.fullName}
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="wholesale-business-name"
                  >
                    Business Name *
                  </label>
                  <input
                    className="w-full border border-neutral-300 bg-white px-3.5 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                    id="wholesale-business-name"
                    name="businessName"
                    onChange={handleChange}
                    placeholder="Company or studio name"
                    required
                    type="text"
                    value={formData.businessName}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="wholesale-email"
                  >
                    Email Address *
                  </label>
                  <input
                    className="w-full border border-neutral-300 bg-white px-3.5 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                    id="wholesale-email"
                    name="email"
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    type="email"
                    value={formData.email}
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="wholesale-phone"
                  >
                    Phone Number *
                  </label>
                  <input
                    className="w-full border border-neutral-300 bg-white px-3.5 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                    id="wholesale-phone"
                    name="phone"
                    onChange={handleChange}
                    placeholder="+61 400 000 000"
                    required
                    type="tel"
                    value={formData.phone}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="wholesale-country"
                  >
                    Country *
                  </label>
                  <input
                    className="w-full border border-neutral-300 bg-white px-3.5 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                    id="wholesale-country"
                    name="country"
                    onChange={handleChange}
                    placeholder="Country / Region"
                    required
                    type="text"
                    value={formData.country}
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="wholesale-business-type"
                  >
                    Business Type *
                  </label>
                  <select
                    className="w-full border border-neutral-300 bg-white px-3.5 py-3 text-sm text-black outline-none transition focus:border-black"
                    id="wholesale-business-type"
                    name="businessType"
                    onChange={handleChange}
                    required
                    value={formData.businessType}
                  >
                    <option value="">Select business type</option>
                    {opportunities.map((item) => (
                      <option key={item.title} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="wholesale-website"
                  >
                    Website <span className="font-normal text-neutral-500">(Optional)</span>
                  </label>
                  <input
                    className="w-full border border-neutral-300 bg-white px-3.5 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                    id="wholesale-website"
                    name="website"
                    onChange={handleChange}
                    placeholder="https://yourbusiness.com"
                    type="url"
                    value={formData.website}
                  />
                </div>

                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="wholesale-volume"
                  >
                    Estimated Order Volume *
                  </label>
                  <select
                    className="w-full border border-neutral-300 bg-white px-3.5 py-3 text-sm text-black outline-none transition focus:border-black"
                    id="wholesale-volume"
                    name="orderVolume"
                    onChange={handleChange}
                    required
                    value={formData.orderVolume}
                  >
                    <option value="">Select estimated volume</option>
                    {volumeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                  htmlFor="wholesale-message"
                >
                  Message *
                </label>
                <textarea
                  className="min-h-32 w-full resize-y border border-neutral-300 bg-white px-3.5 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                  id="wholesale-message"
                  name="message"
                  onChange={handleChange}
                  placeholder="Tell us about your spaces, target launch timeline, preferred diffuser models, or fragrance oil requirements..."
                  required
                  rows={5}
                  value={formData.message}
                />
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] text-neutral-500">
                  * Required fields. Information is kept strictly confidential.
                </p>
                <button
                  className="inline-flex cursor-pointer items-center justify-center gap-2 bg-black px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
                  type="submit"
                >
                  Submit Wholesale Enquiry <ArrowRight size={15} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}

export default WholesalePage
