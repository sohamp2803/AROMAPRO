import { Route, Routes } from "react-router";
import AdminLoginPage from "../pages/admin/AdminLoginPage.jsx";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage.jsx";
import AdminLayout from "../components/admin/AdminLayout.jsx";
import AboutPage from "../pages/AboutPage.jsx";
import CartPage from "../pages/CartPage.jsx";
import CheckoutPage from "../pages/CheckoutPage.jsx";
import CommercialPage from "../pages/CommercialPage.jsx";
import Contact from "../pages/Contact.jsx";
import DiffusersPage from "../pages/DiffusersPage.jsx";
import FragranceOilsPage from "../pages/FragranceOilsPage.jsx";
import HomePage from "../pages/HomePage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import NewDropsPage from "../pages/NewDropsPage.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import ProductPage from "../pages/ProductPage.jsx";
import ScentStoriesPage from "../pages/ScentStoriesPage.jsx";
import ShopPage from "../pages/ShopPage.jsx";
import WholesalePage from "../pages/WholesalePage.jsx";
import WishlistPage from "../pages/WishlistPage.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/new-drops" element={<NewDropsPage />} />
      <Route path="/scent-stories" element={<ScentStoriesPage />} />
      <Route path="/diffusers" element={<DiffusersPage />} />
      <Route path="/fragrance-oils" element={<FragranceOilsPage />} />
      <Route path="/commercial" element={<CommercialPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/about-us" element={<AboutPage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/account" element={<LoginPage />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/contact-us" element={<Contact />} />
      <Route path="/wholesale" element={<WholesalePage />} />
      <Route path="/products/:slug" element={<ProductPage />} />
      <Route path="/admin" element={<AdminLoginPage />} />
      <Route path="/admin/dashboard" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
