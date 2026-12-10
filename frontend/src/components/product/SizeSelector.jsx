function SizeSelector({ sizes, selectedSize, onSelect }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold">Select size</legend>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            aria-pressed={selectedSize === size}
            className={`h-11 min-w-11 rounded-full border px-3 text-sm ${selectedSize === size ? 'border-black bg-black text-white' : 'border-neutral-300'}`}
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
