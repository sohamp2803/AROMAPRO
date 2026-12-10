import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-5 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500">
        404 · AromaPro
      </p>
      <h1 className="mt-3 font-display text-5xl font-bold uppercase tracking-[-0.03em] text-black">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-neutral-600">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Link
        className="mt-7 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
        to="/"
      >
        Back To Home
      </Link>
    </main>
  )
}

export default NotFoundPage
