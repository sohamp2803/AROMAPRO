import { formatPrice } from '../../utils/formatPrice.js'

function CartItem({ item, onRemove, onQuantityChange }) {
  return (
    <article className="grid grid-cols-[92px_1fr] gap-4 border-b border-neutral-200 py-5 sm:grid-cols-[120px_1fr] sm:gap-6 sm:py-6">
      <img
        alt={item.name}
        className="aspect-[4/5] w-full bg-neutral-100 object-cover"
        src={item.image}
      />
      <div className="flex min-w-0 flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500">
              {item.category}
            </p>
            <h2 className="mt-1 font-display text-lg font-bold uppercase tracking-[-0.02em] text-black sm:text-xl">
              {item.name}
            </h2>
          </div>
          <p className="whitespace-nowrap text-sm font-bold text-black">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="sr-only" htmlFor={`quantity-${item.id}-${item.size}`}>
            Quantity for {item.name}
          </label>
          <input
            className="h-9 w-16 border border-neutral-300 bg-white px-2 text-center text-sm font-semibold text-black outline-none focus:border-black"
            id={`quantity-${item.id}-${item.size}`}
            min="1"
            onChange={(event) =>
              onQuantityChange(item.id, item.size, Number(event.target.value))
            }
            type="number"
            value={item.quantity}
          />
          <button
            className="text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500 underline underline-offset-4 transition hover:text-black"
            onClick={() => onRemove(item.id, item.size)}
            type="button"
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  )
}

export default CartItem
