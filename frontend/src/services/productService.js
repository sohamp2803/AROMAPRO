import { products } from '../data/products.js'

export function getProducts(categorySlug) {
  if (!categorySlug) return products
  return products.filter((product) => product.categorySlug === categorySlug)
}

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug) ?? null
}
