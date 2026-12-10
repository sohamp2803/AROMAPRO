
import CartPage from '../pages/CartPage.jsx'
import Contact from '../pages/Contact.jsx'
import HomePage from '../pages/HomePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import ProductPage from '../pages/ProductPage.jsx'
import ShopPage from '../pages/ShopPage.jsx'
import WishlistPage from '../pages/WishlistPage.jsx'

function AppRoutes() {
  const path = window.location.pathname

  if (path === '/') return <HomePage />
  if (path === '/shop') return <ShopPage />
  if (path === '/cart') return <CartPage />
  if (path === '/wishlist') return <WishlistPage />
  if (path === '/contact-us') return <Contact />
  if (path === '/contact') return <Contact />
  if (path.startsWith('/products/')) return <ProductPage />

  return <NotFoundPage />
}

export default AppRoutes
