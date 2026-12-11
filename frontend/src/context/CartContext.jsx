import { useEffect, useState } from 'react'
import CartContext from './cartContext.js'

const cartStorageKey = 'aromapro-cart'

function getSavedCart() {
  const savedCart = window.localStorage.getItem(cartStorageKey)

  if (!savedCart) return []

  try {
    const parsedCart = JSON.parse(savedCart)
    return Array.isArray(parsedCart) ? parsedCart : []
  } catch (error) {
    console.warn('Could not read saved cart.', error)
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(getSavedCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(cartStorageKey, JSON.stringify(items))
    } catch (error) {
      console.warn('Could not save cart.', error)
    }
  }, [items])

  function addItem(product, size) {
    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === product.id && item.size === size)
      if (existing) {
        return currentItems.map((item) => (
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ))
      }
      return [...currentItems, { ...product, size, quantity: 1 }]
    })
  }

  function removeItem(id, size) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id || item.size !== size))
  }

  function updateQuantity(id, size, quantity) {
    if (!Number.isInteger(quantity) || quantity < 1) return
    setItems((currentItems) => currentItems.map((item) => (
      item.id === id && item.size === size ? { ...item, quantity } : item
    )))
  }

  function clearCart() {
    setItems([])
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  )
}
