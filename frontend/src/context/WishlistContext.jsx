import { useState } from 'react'
import WishlistContext from './wishlistContext.js'

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([])

  function toggleWishlist(product) {
    setItems((currentItems) => (
      currentItems.some((item) => item.id === product.id)
        ? currentItems.filter((item) => item.id !== product.id)
        : [...currentItems, product]
    ))
  }

  function isWishlisted(id) {
    return items.some((item) => item.id === id)
  }

  return (
    <WishlistContext.Provider value={{ items, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  )
}
