import { useState } from 'react'
import Button from '../components/common/Button.jsx'
import ProductGallery from '../components/product/ProductGallery.jsx'
import SizeSelector from '../components/product/SizeSelector.jsx'
import { products } from '../data/products.js'
import useCart from '../hooks/useCart.js'

function ProductPage() {
  const slug = window.location.pathname.split('/').filter(Boolean).at(-1)
  const product = products.find((item) => item.slug === slug)
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? '')
  const { addItem } = useCart()

  if (!product) {
    return <main className="mx-auto min-h-[50vh] max-w-7xl px-5 py-12"><h1 className="text-2xl font-bold">Product not found</h1></main>
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-2">
      <ProductGallery image={product.image} name={product.name} />
      <section className="py-4">
        <p className="text-sm text-neutral-500">{product.category}</p>
        <h1 className="mt-2 text-3xl font-black">{product.name}</h1>
        <p className="mt-4 text-xl font-semibold">₹{product.price.toLocaleString('en-IN')}</p>
        <p className="mt-5 leading-7 text-neutral-600">{product.description}</p>
        <div className="mt-7">
          <SizeSelector onSelect={setSelectedSize} selectedSize={selectedSize} sizes={product.sizes} />
        </div>
        <Button className="mt-7 w-full" onClick={() => addItem(product, selectedSize)}>
          Add to bag
        </Button>
      </section>
    </main>
  )
}

export default ProductPage
