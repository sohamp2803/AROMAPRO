import FeaturedProducts from '../components/home/FeaturedProducts.jsx'
import HeroBanner from '../components/home/HeroBanner.jsx'
import { images } from '../data/products.js'

function HomePage() {
  return (
    <main>
      <HeroBanner />
      <section className="bg-[#fbfaf6] px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24" id="collections">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#778674]">Made for every kind of space</p><h2 className="font-serif text-4xl tracking-[-0.035em] text-[#1e3028] sm:text-5xl">Find your atmosphere</h2></div>
            <p className="max-w-xs text-sm leading-6 text-[#68746a] sm:text-right">Scented rituals for home, travel and beyond.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a className="group relative isolate h-[340px] overflow-hidden bg-[#263b31] sm:col-span-2 sm:h-[390px] lg:col-span-1 lg:h-[450px]" href="/shop?category=diffusers">
              <img alt="AromaPro diffuser in a softly styled interior" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" loading="lazy" src={images.miniPro} />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101b17]/80 via-[#101b17]/10 to-transparent" />
              <span className="absolute bottom-7 left-7 text-white"><small className="block text-[9px] uppercase tracking-[0.2em] text-white/75">01 — The instrument</small><strong className="mt-2 block font-serif text-4xl font-normal">Diffusers</strong><em className="mt-3 block text-[10px] not-italic uppercase tracking-[0.16em]">Explore diffusers ↗</em></span>
            </a>
            <a className="group relative isolate h-[340px] overflow-hidden bg-[#6b695b] sm:h-[390px] lg:h-[450px]" href="/shop?category=fragrance-oils">
              <img alt="AromaPro signature fragrance oil" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" loading="lazy" src={images.regal} />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101b17]/75 via-transparent to-transparent" />
              <span className="absolute bottom-7 left-7 text-white"><small className="block text-[9px] uppercase tracking-[0.2em] text-white/75">02 — The signature</small><strong className="mt-2 block max-w-[250px] font-serif text-3xl font-normal leading-tight sm:text-4xl">Signature fragrance oils</strong><em className="mt-3 block text-[10px] not-italic uppercase tracking-[0.16em]">Find your scent ↗</em></span>
            </a>
            <a className="group relative isolate h-[340px] overflow-hidden bg-[#405449] sm:col-span-2 sm:h-[390px] lg:col-span-1 lg:h-[450px]" href="/shop?category=commercial-scenting">
              <img alt="AromaPro scenting in an elegant hotel interior" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" loading="lazy" src={images.hero} />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101b17]/75 via-transparent to-transparent" />
              <span className="absolute bottom-7 left-7 text-white"><small className="block text-[9px] uppercase tracking-[0.2em] text-white/75">03 — The experience</small><strong className="mt-2 block max-w-[250px] font-serif text-3xl font-normal leading-tight sm:text-4xl">Commercial scenting</strong><em className="mt-3 block text-[10px] not-italic uppercase tracking-[0.16em]">For your business ↗</em></span>
            </a>
          </div>
        </div>
      </section>
      <FeaturedProducts />
      <section className="grid bg-[#eae8df] lg:min-h-[570px] lg:grid-cols-2">
        <div className="relative min-h-[370px] overflow-hidden bg-[#d7d4ca] sm:min-h-[500px]">
          <img alt="The portable AromaPro Mini-Pro diffuser" className="absolute inset-0 h-full w-full object-cover object-center" loading="lazy" src={images.miniPro} />
          <span className="absolute bottom-5 left-5 bg-[#fbfaf6]/90 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#263b31] sm:bottom-8 sm:left-8">The Mini-Pro · Made to move</span>
        </div>
        <div className="relative flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-[10%] lg:py-20">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#778674]">A ritual, wherever you are</p>
          <h2 className="font-serif text-[clamp(2.8rem,5vw,4.7rem)] leading-[1.02] tracking-[-0.04em] text-[#1e3028]">Small in form.<br /><i className="font-normal text-[#617669]">Impossible to forget.</i></h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#58645b]">Meet the rechargeable Mini-Pro. Portable waterless cold-air diffusion brings a considered atmosphere to the spaces you move through.</p>
          <a className="mt-8 inline-flex w-fit items-center gap-8 bg-[#1e3b32] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#315c4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c4d]" href="/products/mini-pro">Discover Mini-Pro <span aria-hidden="true" className="text-base">↗</span></a>
          <span className="mt-10 text-[9px] uppercase tracking-[0.2em] text-[#778674]">01 — Designed to move</span>
        </div>
      </section>
      <section aria-label="AromaPro values" className="mx-auto grid max-w-[1440px] divide-y divide-[#e5e1d7] bg-[#fbfaf6] px-6 py-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-10 sm:py-10 lg:px-14">
        <div className="flex items-start gap-4 py-5 sm:px-5 sm:py-2"><span aria-hidden="true" className="font-serif text-2xl text-[#a28d60]">✳</span><p className="text-xs leading-5 text-[#6a746b]"><strong className="font-semibold text-[#24352d]">Waterless cold-air technology</strong><br />A considered approach to scenting.</p></div>
        <div className="flex items-start gap-4 py-5 sm:px-5 sm:py-2"><span aria-hidden="true" className="font-serif text-2xl text-[#a28d60]">⌂</span><p className="text-xs leading-5 text-[#6a746b]"><strong className="font-semibold text-[#24352d]">Australia-based support</strong><br />Here when you need us.</p></div>
        <div className="flex items-start gap-4 py-5 sm:px-5 sm:py-2"><span aria-hidden="true" className="font-serif text-2xl text-[#a28d60]">◌</span><p className="text-xs leading-5 text-[#6a746b]"><strong className="font-semibold text-[#24352d]">For home and business</strong><br />Scent for every kind of space.</p></div>
      </section>
    </main>
  )
}

export default HomePage
