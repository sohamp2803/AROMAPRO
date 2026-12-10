function ProductGallery({ image, name }) {
  return (
    <div className="relative aspect-square overflow-hidden bg-[#eeece5] sm:aspect-[5/4] lg:aspect-[4/5]">
      <img alt={name} className="h-full w-full object-cover" src={image} />
    </div>
  )
}

export default ProductGallery
