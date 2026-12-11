import { useEffect, useState } from 'react'
import WishlistContext from './wishlistContext.js'

const STORAGE_KEY = 'aromapro_wishlist'

function readStoredWishlist() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(readStoredWishlist)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage write errors
    }
  }, [items])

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
