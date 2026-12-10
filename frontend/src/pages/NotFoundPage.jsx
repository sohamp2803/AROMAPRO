function NotFoundPage() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#fbfaf6] px-5 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#778674]">404 · AromaPro</p>
      <h1 className="mt-4 font-serif text-5xl tracking-[-0.04em] text-[#1e3028]">Page not found</h1>
      <p className="mt-3 text-sm text-[#68746a]">The page you’re looking for has drifted away.</p>
      <a className="mt-7 bg-[#1e3b32] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#315c4d]" href="/">Back to home</a>
    </main>
  )
}

export default NotFoundPage
