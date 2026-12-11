import { useEffect, useState } from 'react'
import WishlistContext from './wishlistContext.js'

const wishlistStorageKey = 'aromapro-wishlist'

function getSavedWishlist() {
  const savedWishlist = window.localStorage.getItem(wishlistStorageKey)

  if (!savedWishlist) return []

  try {
    const parsedWishlist = JSON.parse(savedWishlist)
    return Array.isArray(parsedWishlist) ? parsedWishlist : []
  } catch (error) {
    console.warn('Could not read saved wishlist.', error)
    return []
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(getSavedWishlist)

  useEffect(() => {
    try {
      window.localStorage.setItem(wishlistStorageKey, JSON.stringify(items))
    } catch (error) {
      console.warn('Could not save wishlist.', error)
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
