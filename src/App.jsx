import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import { AuthProvider } from "./context/AuthProvider.jsx";
import { CartProvider } from "./context/CartProvider.jsx";

import Layout from "./layouts/Layout.jsx";

import HomePage from "./pages/HomePage.jsx";
import VendorPage from "./pages/VendorPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";
import { Loading } from "./components/Status.jsx";

// Lazy loading for rarely used pages
const SeedPage = lazy(() => import("./pages/SeedPage.jsx"));
const BecomeVendorPage = lazy(() => import("./pages/BecomeVendorPage.jsx"));
const DashboardPage = lazy(() => import("./pages/DashboardPage.jsx"));

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route element={<Layout />}>
                {/* Public pages */}
                <Route index element={<HomePage />} />
                <Route path="vendor/:id" element={<VendorPage />} />

                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />

                {/* Week 6 - Seed Firestore */}
                {import.meta.env.DEV && (
                  <Route path="seed" element={<SeedPage />} />
                )}

                {/* Week 7 - Become a Vendor */}
                <Route path="become-vendor" element={<BecomeVendorPage />} />

                {/* Protected pages */}
                <Route element={<ProtectedRoute />}>
                  <Route path="cart" element={<CartPage />} />
                  <Route path="orders" element={<OrdersPage />} />
                </Route>

                {/* Week 7 - Vendor Dashboard */}
                <Route element={<RoleRoute roles={["vendor"]} />}>
                  <Route path="dashboard" element={<DashboardPage />} />
                </Route>

                {/* 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
