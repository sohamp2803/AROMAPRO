function ProductGallery({ image, name }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-neutral-100">
      <img alt={name} className="aspect-[4/5] w-full object-cover" src={image} />
    </div>
  )
}

export default ProductGallery
