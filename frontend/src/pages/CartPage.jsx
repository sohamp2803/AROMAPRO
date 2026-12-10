import CartItem from '../components/cart/CartItem.jsx'
import Button from '../components/common/Button.jsx'
import useCart from '../hooks/useCart.js'
import { formatPrice } from '../utils/formatPrice.js'

function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart()

  return (
    <main className="min-h-[65vh] bg-[#fbfaf6] px-5 py-10 sm:px-10 sm:py-14 lg:px-14">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-9 border-b border-[#e7e4dc] pb-6 sm:mb-12">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#778674]">AromaPro</p>
          <h1 className="font-serif text-5xl tracking-[-0.045em] text-[#1e3028] sm:text-6xl">Your bag <span className="align-middle font-sans text-sm font-normal tracking-normal text-[#788177]">({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h1>
        </div>
        {items.length ? (
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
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
            <aside className="h-fit border border-[#e2dfd5] bg-[#f6f4ee] p-5 sm:p-7">
              <h2 className="font-serif text-2xl text-[#1e3028]">Order summary</h2>
              <p className="mt-6 flex justify-between border-b border-[#dfdcd2] pb-5 text-sm text-[#526056]"><span>Subtotal</span><strong className="font-semibold text-[#263b31]">{formatPrice(total)}</strong></p>
              <p className="mt-4 text-xs leading-5 text-[#788177]">Shipping and taxes calculated at checkout.</p>
              <Button className="mt-6 w-full justify-between bg-[#1e3b32] px-5 py-4 text-[10px] uppercase tracking-[0.15em] hover:bg-[#315c4d]">Continue to checkout <span aria-hidden="true" className="text-base">→</span></Button>
              <a className="mt-5 block text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-[#536356] underline decoration-[#a5ada3] underline-offset-4" href="/shop">Continue shopping</a>
            </aside>
          </div>
        ) : (
          <div className="flex min-h-[360px] flex-col items-center justify-center px-6 text-center">
            <span aria-hidden="true" className="font-serif text-3xl text-[#a28d60]">✳</span><h2 className="mt-4 font-serif text-3xl text-[#1e3028]">Your bag is taking a moment.</h2><p className="mt-2 text-sm text-[#68746a]">It’s a lovely time to find a new favourite.</p>
            <a className="mt-6 bg-[#1e3b32] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#315c4d]" href="/shop">Explore the collection</a>
          </div>
        )}
      </div>
    </main>
  )
}

export default CartPage
