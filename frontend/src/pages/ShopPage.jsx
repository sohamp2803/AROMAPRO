import { products } from '../data/products.js'
import ProductCard from '../components/product/ProductCard.jsx'

function ShopPage() {
  const category = new URLSearchParams(window.location.search).get('category')
  const visibleProducts = category
    ? products.filter((product) => product.categorySlug === category)
    : products

  return (
    <main className="mx-auto min-h-[50vh] max-w-7xl px-5 py-10">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">The collection</p>
      <h1 className="mb-7 mt-2 text-3xl font-black">{category ? category.replaceAll('-', ' ') : 'Shop all'}</h1>
      {visibleProducts.length ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p>No products found in this collection.</p>
      )}
    </main>
  )
}

export default ShopPage
