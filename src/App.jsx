import React from "react";
import { Routes, Route, useLocation } from "react-router";

import NavBar from "./component/headMain/NavBar";
import Footer from "./component/headMain/Footer";

import HomeScreen from "./component/screens/HomeScreen";
import CartScreen from "./component/screens/CartScreen";
import ProductScreen from "./component/screens/ProductScreen";
import ProductDetailScreen from "./component/screens/ProductDetailScreen";

import MainCheckOutPage from "./component/checkout/MainCheckOutPage";
import DashboardPage from "./component/dashboard/DashboardPage";

import PaymentSuccess from "./Esewa/PaymentSuccess";
import PaymentFailure from "./Esewa/PaymentFailure";

const NotFound = () => {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 px-5 text-center">
      <h1 className="text-7xl font-bold text-primary">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-gray-900">
        Page Not Found
      </h2>

      <p className="mt-2 text-gray-500">
        Sorry, the page you're looking for doesn't exist.
      </p>

      <a
        href="/"
        className="mt-6 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primaryHover"
      >
        Back to Home
      </a>
    </main>
  );
};

const App = () => {
  const location = useLocation();

  // Dashboard has its own layout
  const isDashboard = location.pathname === "/dashboard";

  return (
    <div className="flex min-h-screen w-full flex-col bg-white">

      {/* Navbar */}
      {!isDashboard && <NavBar />}

      {/* Main Content */}
      <main className="flex-1">
        <Routes>
          {/* Home */}
          <Route
            path="/"
            element={<HomeScreen />}
          />

          {/* Products */}
          <Route
            path="/product"
            element={<ProductScreen />}
          />

          <Route
            path="/product-detail"
            element={<ProductDetailScreen />}
          />

          {/* Cart */}
          <Route
            path="/cart"
            element={<CartScreen />}
          />

          {/* Checkout */}
          <Route
            path="/checkout"
            element={<MainCheckOutPage />}
          />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          {/* eSewa */}
          <Route
            path="/payment-success"
            element={<PaymentSuccess />}
          />

          <Route
            path="/payment-fail"
            element={<PaymentFailure />}
          />

          {/* 404 */}
          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </main>

      {/* Footer */}
      {!isDashboard && <Footer />}

    </div>
  );
};

export default App;