import CartItem from '../components/cart/CartItem.jsx'
import Button from '../components/common/Button.jsx'
import useCart from '../hooks/useCart.js'

function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart()

  return (
    <main className="mx-auto min-h-[50vh] max-w-4xl px-5 py-10">
      <h1 className="mb-5 text-3xl font-black">Your bag</h1>
      {items.length ? (
        <>
          {items.map((item) => (
            <CartItem
              item={item}
              key={`${item.id}-${item.size}`}
              onQuantityChange={updateQuantity}
              onRemove={removeItem}
            />
          ))}
          <div className="ml-auto mt-6 max-w-sm">
            <p className="flex justify-between text-lg font-bold"><span>Subtotal</span><span>₹{total.toLocaleString('en-IN')}</span></p>
            <p className="mt-2 text-sm text-neutral-500">Shipping and taxes calculated at checkout.</p>
            <Button className="mt-5 w-full">Continue to checkout</Button>
          </div>
        </>
      ) : (
        <div className="py-10">
          <p className="text-neutral-600">Your bag is empty.</p>
          <a className="mt-4 inline-block font-semibold underline" href="/shop">Explore the collection</a>
        </div>
      )}
    </main>
  )
}

export default CartPage
