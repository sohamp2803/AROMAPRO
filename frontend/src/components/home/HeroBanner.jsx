import heroImage from '../../assets/hero.png'

function HeroBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-100">
      <img
        alt="New-season streetwear collection"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        src={heroImage}
      />
      <div className="mx-auto flex min-h-[420px] max-w-7xl items-end px-6 py-12 sm:min-h-[520px]">
        <div className="max-w-xl rounded-2xl bg-white/85 p-6 backdrop-blur-sm sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em]">The new drop</p>
          <h1 className="mt-3 text-4xl font-black uppercase leading-tight sm:text-6xl">
            Made for your everyday
          </h1>
          <a className="mt-6 inline-block rounded-full bg-black px-6 py-3 text-sm font-semibold text-white" href="/shop">
            Shop the collection
          </a>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
