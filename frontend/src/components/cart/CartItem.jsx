import { formatPrice } from '../../utils/formatPrice.js'

function CartItem({ item, onRemove, onQuantityChange }) {
  return (
    <article className="grid grid-cols-[96px_1fr] gap-4 border-b border-[#e7e4dc] py-5 sm:grid-cols-[132px_1fr] sm:gap-6 sm:py-7">
      <img alt={item.name} className="aspect-square w-full bg-[#eeece5] object-cover" src={item.image} />
      <div className="flex min-w-0 flex-col justify-between gap-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl text-[#1e3028] sm:text-2xl">{item.name}</h2>
            <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#788177]">{item.category}</p>
          </div>
          <p className="whitespace-nowrap text-sm font-medium text-[#263b31]">{formatPrice(item.price * item.quantity)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <label className="sr-only" htmlFor={`quantity-${item.id}-${item.size}`}>Quantity for {item.name}</label>
          <input
            className="h-9 w-16 border border-[#c6c9c0] bg-transparent px-2 text-center text-sm text-[#263b31] outline-none focus:border-[#315c4d] focus:ring-1 focus:ring-[#315c4d]"
            id={`quantity-${item.id}-${item.size}`}
            min="1"
            onChange={(event) => onQuantityChange(item.id, item.size, Number(event.target.value))}
            type="number"
            value={item.quantity}
          />
          <button className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#788177] underline decoration-[#c2c7bd] underline-offset-4 transition hover:text-[#20372f]" onClick={() => onRemove(item.id, item.size)} type="button">Remove</button>
        </div>
      </div>
    </article>
  )
}

export default CartItem
