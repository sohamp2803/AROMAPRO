
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import AnnouncementBar from './components/layout/AnnouncementBar.jsx'
import Footer from './components/layout/Footer.jsx'
import Header from './components/layout/Header.jsx'
import LoadingScreen from './components/common/LoadingScreen.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import { SiteDataProvider } from './context/SiteDataContext.jsx'
import { AdminAuthProvider } from './context/AdminAuthContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function App() {
  const { pathname } = useLocation()
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/')

  return (
    <LoadingScreen>
      <ScrollToTop />
      <SiteDataProvider>
        <AdminAuthProvider>
          {isAdminRoute ? (
            <AppRoutes />
          ) : (
            <CartProvider>
              <WishlistProvider>
                <AnnouncementBar />
                <Header />
                <AppRoutes />
                <Footer />
              </WishlistProvider>
            </CartProvider>
          )}
        </AdminAuthProvider>
      </SiteDataProvider>
    </LoadingScreen>
  )
}

export default App
