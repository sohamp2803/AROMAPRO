


import AnnouncementBar from './components/layout/AnnouncementBar.jsx'
import Footer from './components/layout/Footer.jsx'
import Header from './components/layout/Header.jsx'
import LoadingScreen from './components/common/LoadingScreen.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

function App() {
  return (
    <LoadingScreen>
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
