
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import AnnouncementBar from './components/layout/AnnouncementBar.jsx'
import Footer from './components/layout/Footer.jsx'
import Header from './components/layout/Header.jsx'
import LoadingScreen from './components/common/LoadingScreen.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function App() {
  return (
    <LoadingScreen>
      <ScrollToTop />
      <CartProvider>
        <WishlistProvider>
          <AnnouncementBar />
          <Header />
          <AppRoutes />
          <Footer />
        </WishlistProvider>
      </CartProvider>
    </LoadingScreen>
  )
}

export default App
