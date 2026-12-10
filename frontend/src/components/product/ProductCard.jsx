import useCart from '../../hooks/useCart.js'
import useWishlist from '../../hooks/useWishlist.js'
import { formatPrice } from '../../utils/formatPrice.js'

function ProductCard({ product }) {
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const wishlisted = isWishlisted(product.id)

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#ebe9e2]">
        <a aria-label={`View ${product.name}`} className="absolute inset-0" href={`/products/${product.slug}`}>
          <img alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]" loading="lazy" src={product.image} />
        </a>
        <button
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#fbfaf6]/90 font-serif text-xl text-[#31443a] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31443a]"
          onClick={() => toggleWishlist(product)}
          type="button"
        >{wishlisted ? '♥' : '♡'}</button>
        <span className="absolute left-3 top-3 bg-[#f7f5ef] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#3d5748]">Offer</span>
      </div>
      <div className="pt-4">
        <p className="mb-1.5 text-[9px] uppercase tracking-[0.14em] text-[#788177]">{product.category}</p>
        <a className="font-serif text-[20px] leading-tight text-[#23372e] transition hover:text-[#72806e]" href={`/products/${product.slug}`}>{product.name}</a>
        <p className="mt-2 flex items-center gap-2 text-xs text-[#263b31]"><span className="font-medium">{product.pricePrefix ? `${product.pricePrefix} ` : ''}{formatPrice(product.price)}</span><del className="text-[#8b9088]">{formatPrice(product.compareAt)}</del></p>
        <button className="mt-4 flex w-full items-center justify-between border border-[#bdc2b9] px-3 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#263b31] transition hover:border-[#1e3b32] hover:bg-[#1e3b32] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c4d]" onClick={() => addItem(product, product.sizes[0])} type="button">Add to bag <span aria-hidden="true" className="text-base">+</span></button>
      </div>
    </article>
  )
}

export default ProductCard
