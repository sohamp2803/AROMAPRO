import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import CartItem from '../components/cart/CartItem.jsx'
import Button from '../components/common/Button.jsx'
import useCart from '../hooks/useCart.js'
import { formatPrice } from '../utils/formatPrice.js'

function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart()
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <main className="min-h-[65vh] bg-white px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 border-b border-neutral-200 pb-5 sm:mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            AromaPro Bag
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-black sm:text-5xl">
            Your Bag <span className="text-lg font-medium text-neutral-500">({count})</span>
          </h1>
        </div>

        {items.length ? (
          <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
            <div>
              {items.map((item) => (
                <CartItem
                  item={item}
                  key={`${item.id}-${item.size}`}
                  onQuantityChange={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>

            <aside className="h-fit border border-neutral-200 bg-neutral-50 p-6">
              <h2 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-black">
                Order Summary
              </h2>
              <p className="mt-5 flex justify-between border-b border-neutral-200 pb-4 text-sm text-neutral-600">
                <span>Subtotal</span>
                <strong className="font-bold text-black">{formatPrice(total)}</strong>
              </p>
              <p className="mt-4 text-xs leading-5 text-neutral-500">
                Shipping and taxes calculated at checkout.
              </p>
              <Button className="mt-6 w-full justify-between bg-black px-5 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-neutral-800">
                <span>Checkout</span>
                <ArrowRight size={15} />
              </Button>
              <Link
                className="mt-4 block text-center text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-600 underline underline-offset-4 hover:text-black"
                to="/shop"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        ) : (
          <div className="flex min-h-[340px] flex-col items-center justify-center px-6 text-center">
            <h2 className="font-display text-3xl font-bold uppercase text-black">
              Your bag is empty.
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Looks like you haven’t added any scents or diffusers yet.
            </p>
            <Link
              className="mt-6 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              to="/shop"
            >
              Explore Collection
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}

export default CartPage
