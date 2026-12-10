function SizeSelector({ sizes, selectedSize, onSelect }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold">Select size</legend>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            aria-pressed={selectedSize === size}
            className={`h-11 min-w-11 border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c4d] ${selectedSize === size ? 'border-[#1e3b32] bg-[#1e3b32] text-white' : 'border-[#c6c9c0] text-[#263b31] hover:border-[#1e3b32]'}`}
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
