import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { images } from '../data/products.js'

function LoginPage() {
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submittedMessage, setSubmittedMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (mode === 'login') {
      setSubmittedMessage(`Signed in as ${email}. Welcome back to AromaPro.`)
    } else {
      setSubmittedMessage(`Account created for ${fullName || email}. Welcome to AromaPro.`)
    }
  }

  return (
    <main className="grid min-h-[calc(100dvh-97px)] bg-white lg:grid-cols-2">
      <section className="relative isolate hidden overflow-hidden bg-black text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        <img
          alt="AromaPro luxury scented interior"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-55"
          src={images.hero}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-black/30"
        />

        <span className="w-fit bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black">
          AromaPro Member Club
        </span>

        <div className="max-w-lg">
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.96] tracking-[-0.03em]">
            Elevate Your Everyday Atmosphere.
          </h1>
          <p className="mt-4 text-sm leading-6 text-neutral-200">
            Sign in for faster checkout, order tracking, saved fragrance oils, and early access to limited cold-air diffuser drops.
          </p>

          <div className="mt-8 grid gap-3 border-t border-white/20 pt-6 text-xs text-neutral-200">
            <div className="flex items-center gap-2.5">
              <Sparkles size={15} className="text-white" />
              <span>Early access to new diffuser & oil drops</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Truck size={15} className="text-white" />
              <span>Live order tracking & express dispatch updates</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={15} className="text-white" />
              <span>Manage commercial & home refill schedules</span>
            </div>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-4 py-12 sm:px-8 lg:px-14">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
              AromaPro Account
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
              {mode === 'login' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              {mode === 'login'
                ? 'Enter your details to access your AromaPro account.'
                : 'Join AromaPro for exclusive scent drops and faster checkout.'}
            </p>
          </div>

          <div className="mb-7 grid grid-cols-2 border border-neutral-300 bg-neutral-100 p-1">
            <button
              className={`py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition ${
                mode === 'login' ? 'bg-black text-white' : 'text-neutral-600 hover:text-black'
              }`}
              onClick={() => {
                setMode('login')
                setSubmittedMessage('')
              }}
              type="button"
            >
              Sign In
            </button>
            <button
              className={`py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition ${
                mode === 'register' ? 'bg-black text-white' : 'text-neutral-600 hover:text-black'
              }`}
              onClick={() => {
                setMode('register')
                setSubmittedMessage('')
              }}
              type="button"
            >
              Register
            </button>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div>
                <label
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                  htmlFor="login-name"
                >
                  Full Name
                </label>
                <input
                  className="w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                  id="login-name"
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Enter your full name"
                  required
                  type="text"
                  value={fullName}
                />
              </div>
            )}

            <div>
              <label
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                htmlFor="login-email"
              >
                Email Address
              </label>
              <input
                className="w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                id="login-email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                type="email"
                value={email}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  className="text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                  htmlFor="login-password"
                >
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500 underline underline-offset-4 hover:text-black"
                    onClick={() =>
                      setSubmittedMessage('Password reset instructions will be sent to your email.')
                    }
                    type="button"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  className="w-full border border-neutral-300 bg-white px-4 py-3 pr-11 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                  id="login-password"
                  minLength={6}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                />
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 transition hover:text-black"
                  onClick={() => setShowPassword(!showPassword)}
                  type="button"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              className="mt-2 flex items-center justify-between bg-black px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              type="submit"
            >
              <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {submittedMessage && (
            <div
              className="mt-5 border border-black bg-neutral-50 px-4 py-3 text-xs font-semibold text-black"
              role="status"
            >
              {submittedMessage}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-neutral-200 pt-5 text-[11px] text-neutral-500">
            <span className="inline-flex items-center gap-1.5">
              <Lock size={13} className="text-black" />
              Secure Encrypted Login
            </span>
            <Link
              className="font-bold uppercase tracking-[0.12em] text-black underline underline-offset-4 hover:text-neutral-600"
              to="/shop"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
