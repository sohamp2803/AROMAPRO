import useCart from '../../hooks/useCart.js'
import useWishlist from '../../hooks/useWishlist.js'
import Button from '../common/Button.jsx'

function ProductCard({ product }) {
  const { addItem } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  return (
    <article className="min-w-0">
      <a className="block overflow-hidden rounded-xl bg-neutral-100" href={`/products/${product.slug}`}>
        <img alt={product.name} className="aspect-[3/4] w-full object-cover" loading="lazy" src={product.image} />
      </a>
      <div className="flex items-start justify-between gap-2 pt-3">
        <div>
          <a className="font-semibold hover:underline" href={`/products/${product.slug}`}>{product.name}</a>
          <p className="mt-1 text-sm text-neutral-600">{product.category}</p>
        </div>
        <button
          aria-label={isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted(product.id)}
          className="px-1 text-xl"
          onClick={() => toggleWishlist(product)}
          type="button"
        >
          {isWishlisted(product.id) ? '♥' : '♡'}
        </button>
      </div>
      <p className="mt-2 font-semibold">₹{product.price.toLocaleString('en-IN')}</p>
      <Button className="mt-3 w-full px-3 py-2 text-xs" onClick={() => addItem(product, product.sizes[0])}>
        Add to bag
      </Button>
    </article>
  )
}

export default ProductCard
