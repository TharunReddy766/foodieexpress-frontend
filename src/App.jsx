// ============================================
// App.jsx
// The root component. It sets up:
//   1. Context providers (global state)
//   2. The router (page navigation)
//   3. The layout: Navbar + page content + Footer
// ============================================

import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// Context providers
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import { FavouritesProvider } from "./context/FavouritesContext";
import { CartProvider } from "./context/CartContext";

// Shared components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

// Pages
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import FoodDetails from "./pages/FoodDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Auth from "./pages/Auth";
import MyOrders from "./pages/MyOrders";
import NotFound from "./pages/NotFound";
import Favourites from "./pages/Favourites";

// A tiny helper component that scrolls to the top whenever the page changes.
// Without it, opening a new page can keep the old scroll position.
// It shows nothing on screen, so it returns null.
function ScrollToTop() {
  const { pathname } = useLocation();

  // Runs every time the URL path changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    // Provider order: ToastProvider is outermost because
    // Auth, Favourites and Cart all call showToast().
    <ToastProvider>
      <AuthProvider>
        <FavouritesProvider>
          <CartProvider>
            {/* BrowserRouter must wrap everything that uses routing
                (Navbar uses Link, so it must be inside) */}
            <BrowserRouter>
              <ScrollToTop />
              <Navbar />
              <Toast />

              <main className="app-main">
                {/* Routes picks the FIRST Route whose path matches the URL */}
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/food/:id" element={<FoodDetails />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/orders" element={<MyOrders />} />
                  {/* path="*" matches anything else, so it's our 404 page */}
                  <Route path="/favourites" element={<Favourites />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>

              <Footer />
            </BrowserRouter>
          </CartProvider>
        </FavouritesProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;