import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, ShieldCheck, Truck } from 'lucide-react'
import useCart from '../hooks/useCart.js'
import { formatPrice } from '../utils/formatPrice.js'

const australianStates = ['VIC', 'NSW', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT']

function generateOrderNumber() {
  return `AP-${Math.floor(100000 + Math.random() * 900000)}`
}

function validateCardExpiry(value) {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value.trim())
  if (!match) {
    return 'Enter expiry in MM/YY format'
  }
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  const now = new Date()
  const expiryEnd = new Date(year, month, 0, 23, 59, 59)
  if (expiryEnd < now) {
    return 'Card has expired'
  }
  return true
}

function getInputClass(hasError) {
  return `w-full border bg-white px-3.5 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 ${
    hasError
      ? 'border-rose-600 focus:border-rose-600'
      : 'border-neutral-300 focus:border-black'
  }`
}

function FieldError({ error }) {
  if (!error) return null
  return (
    <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
      {error.message}
    </p>
  )
}

function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [completedOrder, setCompletedOrder] = useState(null)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
    shouldUnregister: true,
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: 'VIC',
      postcode: '',
      shippingMethod: 'standard',
      cardName: '',
      cardNumber: '',
      cardExpiry: '',
      cardCvc: '',
    },
  })

  const shippingMethod = useWatch({
    control,
    name: 'shippingMethod',
    defaultValue: 'standard',
  })
  const qualifiesFreeExpress = total >= 150
  const shippingCost = qualifiesFreeExpress
    ? 0
    : shippingMethod === 'express'
      ? 25
      : 15
  const grandTotal = total + shippingCost

  function onSubmit(data) {
    const orderNumber = generateOrderNumber()
    setCompletedOrder({
      orderNumber,
      fullName: data.fullName.trim(),
      email: data.email.trim(),
      address: `${data.address.trim()}, ${data.city.trim()} ${data.state} ${data.postcode.trim()}`,
      items: [...items],
      subtotal: total,
      shipping: shippingCost,
      total: grandTotal,
      shippingMethod: data.shippingMethod,
      paymentMethod,
    })
    clearCart()
  }

  if (completedOrder) {
    return (
      <main className="min-h-[65vh] bg-white px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-10">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 size={26} />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em]">
              Order Confirmed
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
            Thank You, {completedOrder.fullName}.
          </h1>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            Your order <span className="font-bold text-black">{completedOrder.orderNumber}</span> has been placed. A confirmation receipt has been prepared for{' '}
            <span className="font-semibold text-black">{completedOrder.email}</span>.
          </p>

          <div className="mt-6 border-y border-neutral-200 py-5 text-xs leading-6 text-neutral-700">
            <p className="font-bold uppercase tracking-[0.14em] text-neutral-500">
              Dispatch Address
            </p>
            <p className="mt-1 font-medium text-black">{completedOrder.address}</p>
            <p className="mt-1 text-neutral-500">
              {completedOrder.shippingMethod === 'express'
                ? 'Express Australia-Wide Dispatch'
                : 'Standard Australia-Wide Dispatch'}{' '}
              from Melbourne
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {completedOrder.items.map((item) => (
              <div
                className="flex items-center justify-between text-sm"
                key={`${item.id}-${item.size}`}
              >
                <span className="text-neutral-700">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-bold text-black">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-2 border-t border-neutral-200 pt-4 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span>{formatPrice(completedOrder.subtotal)}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Shipping</span>
              <span>{completedOrder.shipping === 0 ? 'FREE' : formatPrice(completedOrder.shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-neutral-200 pt-3 text-base font-bold text-black">
              <span>Total Paid (AUD)</span>
              <span>{formatPrice(completedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center gap-2 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              to="/shop"
            >
              Continue Shopping <ArrowRight size={15} />
            </Link>
            <Link
              className="inline-flex items-center gap-2 border border-neutral-300 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:border-black"
              to="/"
            >
              Back To Home
            </Link>
          </div>
        </div>
      </main>
    )
  }

  if (!items.length) {
    return (
      <main className="min-h-[65vh] bg-white px-4 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-xl flex-col items-center border border-neutral-200 bg-neutral-50 px-6 py-14 text-center">
          <h1 className="font-display text-3xl font-bold uppercase text-black">
            Your bag is empty.
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Add a diffuser or fragrance oil to your bag before checking out.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              className="bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              to="/shop"
            >
              Explore Collection
            </Link>
            <Link
              className="border border-neutral-300 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:border-black"
              to="/cart"
            >
              Return To Bag
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[65vh] bg-white px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 border-b border-neutral-200 pb-5">
          <Link
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500 transition hover:text-black"
            to="/cart"
          >
            <ArrowLeft size={13} /> Back To Bag
          </Link>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-black sm:text-5xl">
            Checkout
          </h1>
        </div>

        <form
          className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12"
          noValidate
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="space-y-10">
            {/* CONTACT */}
            <section>
              <h2 className="border-b border-neutral-200 pb-3 font-display text-xl font-bold uppercase tracking-[-0.02em] text-black">
                1. Contact Details
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="checkout-email"
                  >
                    Email Address *
                  </label>
                  <input
                    aria-invalid={Boolean(errors.email)}
                    className={getInputClass(errors.email)}
                    id="checkout-email"
                    placeholder="you@example.com"
                    type="email"
                    {...register('email', {
                      required: 'Email address is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address',
                      },
                    })}
                  />
                  <FieldError error={errors.email} />
                </div>

                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="checkout-phone"
                  >
                    Phone Number *
                  </label>
                  <input
                    aria-invalid={Boolean(errors.phone)}
                    className={getInputClass(errors.phone)}
                    id="checkout-phone"
                    placeholder="+61 400 000 000"
                    type="tel"
                    {...register('phone', {
                      required: 'Phone number is required',
                      validate: (value) => {
                        const digits = value.replace(/\D/g, '')
                        return digits.length >= 8 && digits.length <= 15
                          ? true
                          : 'Enter a valid phone number (8–15 digits)'
                      },
                    })}
                  />
                  <FieldError error={errors.phone} />
                </div>
              </div>
            </section>

            {/* SHIPPING ADDRESS */}
            <section>
              <h2 className="border-b border-neutral-200 pb-3 font-display text-xl font-bold uppercase tracking-[-0.02em] text-black">
                2. Shipping Address
              </h2>
              <div className="mt-5 space-y-5">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="checkout-name"
                  >
                    Full Name *
                  </label>
                  <input
                    aria-invalid={Boolean(errors.fullName)}
                    className={getInputClass(errors.fullName)}
                    id="checkout-name"
                    placeholder="Alex Morgan"
                    type="text"
                    {...register('fullName', {
                      required: 'Full name is required',
                      minLength: {
                        value: 2,
                        message: 'Full name must be at least 2 characters',
                      },
                    })}
                  />
                  <FieldError error={errors.fullName} />
                </div>

                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="checkout-address"
                  >
                    Street Address *
                  </label>
                  <input
                    aria-invalid={Boolean(errors.address)}
                    className={getInputClass(errors.address)}
                    id="checkout-address"
                    placeholder="123 Collins Street"
                    type="text"
                    {...register('address', {
                      required: 'Street address is required',
                      minLength: {
                        value: 5,
                        message: 'Enter a complete street address',
                      },
                    })}
                  />
                  <FieldError error={errors.address} />
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                      htmlFor="checkout-city"
                    >
                      Suburb / City *
                    </label>
                    <input
                      aria-invalid={Boolean(errors.city)}
                      className={getInputClass(errors.city)}
                      id="checkout-city"
                      placeholder="Melbourne"
                      type="text"
                      {...register('city', {
                        required: 'Suburb or city is required',
                        minLength: {
                          value: 2,
                          message: 'Enter a valid suburb or city',
                        },
                      })}
                    />
                    <FieldError error={errors.city} />
                  </div>

                  <div>
                    <label
                      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                      htmlFor="checkout-state"
                    >
                      State *
                    </label>
                    <select
                      aria-invalid={Boolean(errors.state)}
                      className={getInputClass(errors.state)}
                      id="checkout-state"
                      {...register('state', {
                        required: 'State is required',
                      })}
                    >
                      {australianStates.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <FieldError error={errors.state} />
                  </div>

                  <div>
                    <label
                      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                      htmlFor="checkout-postcode"
                    >
                      Postcode *
                    </label>
                    <input
                      aria-invalid={Boolean(errors.postcode)}
                      className={getInputClass(errors.postcode)}
                      id="checkout-postcode"
                      maxLength={4}
                      placeholder="3000"
                      type="text"
                      {...register('postcode', {
                        required: 'Postcode is required',
                        pattern: {
                          value: /^\d{4}$/,
                          message: 'Enter a 4-digit postcode',
                        },
                      })}
                    />
                    <FieldError error={errors.postcode} />
                  </div>
                </div>
              </div>
            </section>

            {/* DELIVERY METHOD */}
            <section>
              <h2 className="border-b border-neutral-200 pb-3 font-display text-xl font-bold uppercase tracking-[-0.02em] text-black">
                3. Delivery Method
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer items-start justify-between border p-4 transition ${shippingMethod === 'standard' ? 'border-black bg-neutral-50' : 'border-neutral-200 bg-white hover:border-neutral-400'}`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      className="mt-1 accent-black"
                      type="radio"
                      value="standard"
                      {...register('shippingMethod', { required: 'Select a delivery method' })}
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-black">
                        Standard Shipping
                      </p>
                      <p className="mt-1 text-xs text-neutral-600">
                        3–5 business days from Melbourne
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-black">
                    {qualifiesFreeExpress ? 'FREE' : formatPrice(15)}
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer items-start justify-between border p-4 transition ${shippingMethod === 'express' ? 'border-black bg-neutral-50' : 'border-neutral-200 bg-white hover:border-neutral-400'}`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      className="mt-1 accent-black"
                      type="radio"
                      value="express"
                      {...register('shippingMethod', { required: 'Select a delivery method' })}
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-black">
                        Express Shipping
                      </p>
                      <p className="mt-1 text-xs text-neutral-600">
                        1–3 business days metro Australia
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-black">
                    {qualifiesFreeExpress ? 'FREE' : formatPrice(25)}
                  </span>
                </label>
              </div>
              <FieldError error={errors.shippingMethod} />
            </section>

            {/* PAYMENT */}
            <section>
              <h2 className="border-b border-neutral-200 pb-3 font-display text-xl font-bold uppercase tracking-[-0.02em] text-black">
                4. Payment
              </h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {[
                  { id: 'card', label: 'Credit / Debit Card' },
                  { id: 'paypal', label: 'PayPal' },
                  { id: 'afterpay', label: 'Afterpay' },
                ].map((option) => (
                  <button
                    className={`cursor-pointer border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition ${paymentMethod === option.id ? 'border-black bg-black text-white' : 'border-neutral-300 bg-white text-black hover:border-black'}`}
                    key={option.id}
                    onClick={() => setPaymentMethod(option.id)}
                    type="button"
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' ? (
                <div className="mt-5 space-y-4 border border-neutral-200 bg-neutral-50 p-5">
                  <div>
                    <label
                      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                      htmlFor="checkout-card-name"
                    >
                      Name On Card *
                    </label>
                    <input
                      aria-invalid={Boolean(errors.cardName)}
                      className={getInputClass(errors.cardName)}
                      id="checkout-card-name"
                      placeholder="Alex Morgan"
                      type="text"
                      {...register('cardName', {
                        required: 'Cardholder name is required',
                        minLength: {
                          value: 2,
                          message: 'Enter the name shown on your card',
                        },
                      })}
                    />
                    <FieldError error={errors.cardName} />
                  </div>

                  <div>
                    <label
                      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                      htmlFor="checkout-card"
                    >
                      Card Number *
                    </label>
                    <input
                      aria-invalid={Boolean(errors.cardNumber)}
                      className={getInputClass(errors.cardNumber)}
                      id="checkout-card"
                      placeholder="4242 4242 4242 4242"
                      type="text"
                      {...register('cardNumber', {
                        required: 'Card number is required',
                        validate: (value) => {
                          const digits = value.replace(/[\s-]/g, '')
                          return /^\d{13,19}$/.test(digits)
                            ? true
                            : 'Enter a valid 13–19 digit card number'
                        },
                      })}
                    />
                    <FieldError error={errors.cardNumber} />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                        htmlFor="checkout-expiry"
                      >
                        Expiry (MM/YY) *
                      </label>
                      <input
                        aria-invalid={Boolean(errors.cardExpiry)}
                        className={getInputClass(errors.cardExpiry)}
                        id="checkout-expiry"
                        maxLength={5}
                        placeholder="08/29"
                        type="text"
                        {...register('cardExpiry', {
                          required: 'Expiry date is required',
                          validate: validateCardExpiry,
                        })}
                      />
                      <FieldError error={errors.cardExpiry} />
                    </div>

                    <div>
                      <label
                        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                        htmlFor="checkout-cvc"
                      >
                        CVC *
                      </label>
                      <input
                        aria-invalid={Boolean(errors.cardCvc)}
                        className={getInputClass(errors.cardCvc)}
                        id="checkout-cvc"
                        maxLength={4}
                        placeholder="123"
                        type="text"
                        {...register('cardCvc', {
                          required: 'CVC is required',
                          pattern: {
                            value: /^\d{3,4}$/,
                            message: 'Enter a 3 or 4 digit CVC',
                          },
                        })}
                      />
                      <FieldError error={errors.cardCvc} />
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-4 border border-neutral-200 bg-neutral-50 p-4 text-xs text-neutral-600">
                  You will complete your {paymentMethod === 'paypal' ? 'PayPal' : 'Afterpay'} payment confirmation when you place your order.
                </p>
              )}
            </section>
          </div>

          {/* ORDER SUMMARY SIDEBAR */}
          <aside className="h-fit border border-neutral-200 bg-neutral-50 p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-black">
              Order Summary
            </h2>

            <div className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
              {items.map((item) => (
                <div
                  className="flex items-center gap-3 py-3.5"
                  key={`${item.id}-${item.size}`}
                >
                  <img
                    alt={item.name}
                    className="h-14 w-12 shrink-0 bg-neutral-200 object-cover"
                    src={item.image}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold uppercase tracking-[0.06em] text-black">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-neutral-500">
                      {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-black">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span className="font-medium text-black">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Shipping</span>
                <span className="font-medium text-black">
                  {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                </span>
              </div>
              {!qualifiesFreeExpress && (
                <p className="text-[11px] text-neutral-500">
                  Add {formatPrice(150 - total)} more for free express shipping.
                </p>
              )}
              <div className="flex justify-between border-t border-neutral-200 pt-3 text-base font-bold text-black">
                <span>Total (AUD)</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              className="mt-6 flex w-full cursor-pointer items-center justify-between bg-black px-5 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              type="submit"
            >
              <span>Place Order · {formatPrice(grandTotal)}</span>
              <ArrowRight size={15} />
            </button>

            <div className="mt-5 space-y-2 border-t border-neutral-200 pt-4 text-[11px] text-neutral-600">
              <div className="flex items-center gap-2">
                <Lock size={13} className="shrink-0 text-black" />
                <span>Encrypted &amp; secure checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={13} className="shrink-0 text-black" />
                <span>Dispatched from Melbourne, Australia</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={13} className="shrink-0 text-black" />
                <span>30-day peace of mind guarantee</span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </main>
  )
}

export default CheckoutPage
