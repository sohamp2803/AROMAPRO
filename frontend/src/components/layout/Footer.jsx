function Footer() {
  return (
    <footer className="mt-16 bg-neutral-950 px-5 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row">
        <a className="text-xl font-black tracking-[0.2em]" href="/">AROMA</a>
        <p className="text-sm text-neutral-400">Everyday streetwear, made for your everyday.</p>
        <p className="text-xs text-neutral-500">© {new Date().getFullYear()} AROMA</p>
      </div>
    </footer>
  )
}

export default Footer
