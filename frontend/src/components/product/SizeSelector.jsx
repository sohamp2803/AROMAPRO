function SizeSelector({ sizes, selectedSize, onSelect }) {
  return (
    <fieldset>
      <legend className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-black">
        Select Size
      </legend>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            aria-pressed={selectedSize === size}
            className={`h-11 min-w-14 border px-4 text-xs font-bold uppercase tracking-[0.1em] transition ${
              selectedSize === size
                ? 'border-black bg-black text-white'
                : 'border-neutral-300 bg-white text-black hover:border-black'
            }`}
            key={size}
            onClick={() => onSelect(size)}
            type="button"
          >
            {size}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default SizeSelector
