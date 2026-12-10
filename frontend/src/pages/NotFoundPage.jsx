function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[50vh] max-w-7xl flex-col items-center justify-center px-5 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">404</p>
      <h1 className="mt-2 text-3xl font-black">Page not found</h1>
      <a className="mt-5 underline" href="/">Back to home</a>
    </main>
  )
}

export default NotFoundPage
