import { images } from '../../data/products.js'

function HeroBanner() {
  return (
    <section className="relative isolate min-h-[590px] overflow-hidden bg-[#1a2923] text-white sm:min-h-[650px] lg:min-h-[710px]">
      <img alt="An elegant hotel lobby with a diffuser and soft evening light" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" fetchPriority="high" src={images.hero} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101d18]/80 via-[#101d18]/45 to-[#101d18]/10" />
      <div className="mx-auto flex min-h-[590px] max-w-[1440px] flex-col justify-center px-6 pb-20 pt-16 sm:min-h-[650px] sm:px-10 lg:min-h-[710px] lg:px-14">
        <div className="max-w-[740px]">
          <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.24em] text-[#e2d7b6] sm:text-xs">AromaPro · The art of atmosphere</p>
          <h1 className="font-serif text-[clamp(3.2rem,7vw,6.6rem)] leading-[0.94] tracking-[-0.045em] text-[#fbfaf6]">Scent the feeling<br />of coming home.</h1>
          <p className="mt-7 max-w-md text-sm leading-7 text-white/85 sm:text-base">Thoughtful fragrance for the places where life unfolds.</p>
          <a className="mt-8 inline-flex min-h-12 items-center gap-8 border border-[#eee6d4]/70 px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#f4f0e7] hover:text-[#20372f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="/shop">Discover the collection <span aria-hidden="true" className="text-base">↗</span></a>
          <div className="mt-14 flex items-center gap-4 border-l border-[#d6c7a2] pl-4 text-[10px] leading-5 text-white/80 sm:mt-16 sm:text-[11px]"><span aria-hidden="true" className="font-serif text-2xl text-[#d6c7a2]">✳</span><span>Waterless cold-air scenting<br /><strong className="font-medium text-white">A more considered way to fragrance</strong></span></div>
        </div>
      </div>
      <span className="absolute bottom-7 right-7 hidden text-[9px] uppercase tracking-[0.2em] text-white/80 sm:block lg:right-14">01 / 03&nbsp;&nbsp; — &nbsp;&nbsp;THE AROMAPRO EDIT</span>
      <a aria-label="Scroll to explore" className="absolute bottom-5 left-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-lg text-white transition hover:bg-white hover:text-[#20372f] sm:left-10 lg:left-14" href="#collections">↓</a>
    </section>
  )
}

export default HeroBanner
