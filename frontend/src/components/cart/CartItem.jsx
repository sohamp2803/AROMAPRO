function CartItem({ item, onRemove, onQuantityChange }) {
  return (
    <article className="flex gap-4 border-b border-neutral-200 py-5">
      <img alt={item.name} className="h-28 w-24 rounded-lg bg-neutral-100 object-cover" src={item.image} />
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between gap-3">
          <div>
            <h2 className="font-semibold">{item.name}</h2>
            <p className="mt-1 text-sm text-neutral-500">Size: {item.size}</p>
          </div>
          <p className="font-semibold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <label htmlFor={`quantity-${item.id}-${item.size}`}>Qty</label>
          <input
            className="w-16 rounded border border-neutral-300 px-2 py-1"
            id={`quantity-${item.id}-${item.size}`}
            min="1"
            onChange={(event) => onQuantityChange(item.id, item.size, Number(event.target.value))}
            type="number"
            value={item.quantity}
          />
          <button className="underline" onClick={() => onRemove(item.id, item.size)} type="button">Remove</button>
        </div>
      </div>
    </article>
  )
}

export default CartItem
