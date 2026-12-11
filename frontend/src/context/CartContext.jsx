import { useEffect, useState } from 'react'
import CartContext from './cartContext.js'

const STORAGE_KEY = 'aromapro_cart'

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage write errors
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
