import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import CartItem from '../components/cart/CartItem.jsx'
import ProductCard from '../components/product/ProductCard.jsx'
import { useProducts } from '../context/siteDataContext.js'
import useCart from '../hooks/useCart.js'
import { formatPrice } from '../utils/formatPrice.js'

function CartPage() {
  const products = useProducts()
  const popularProducts = products.slice(0, 4)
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
              <Link
                className="mt-6 flex w-full items-center justify-between bg-black px-5 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
                to="/checkout"
              >
                <span>Checkout</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                className="mt-4 block text-center text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-600 underline underline-offset-4 hover:text-black"
                to="/shop"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        ) : (
          <div>
            <div className="mb-12 flex flex-col items-center justify-center border border-neutral-200 bg-neutral-50 px-6 py-12 text-center">
              <h2 className="font-display text-2xl font-bold uppercase text-black sm:text-3xl">
                Your bag is empty.
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Use Quick Add on any product below to add it straight to your bag.
              </p>
              <Link
                className="mt-6 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
                to="/shop"
              >
                Explore Full Collection
              </Link>
            </div>

            <section>
              <div className="mb-6 flex items-end justify-between border-b border-neutral-200 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                    Bestsellers
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-black">
                    Popular Diffusers &amp; Oils
                  </h2>
                </div>
                <Link
                  className="text-xs font-bold uppercase tracking-[0.14em] text-black underline underline-offset-4 hover:text-neutral-600"
                  to="/shop"
                >
                  Shop All
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-6">
                {popularProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  )
}

export default CartPage
