import React, { useState } from "react";
import { NavLink } from "react-router";
import { FiArrowLeft, FiShoppingCart } from "react-icons/fi";
import CartCheckOut from "./cartScreenComponent/CartCheckOut";
import CartItem from "./cartScreenComponent/CartItem";

const CartScreen = () => {
  const [cartData, setCartData] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-8 md:px-10 lg:px-20">

      {/* Header */}
      <div className="mb-8">

        <p className="text-center text-sm font-semibold uppercase tracking-widest text-primary">
          Tech Lake
        </p>

        <h1 className="mt-1 text-center text-3xl font-bold text-gray-900 md:text-4xl">
          Shopping Cart
        </h1>

        {cartData.length > 0 && (
          <p className="mt-2 text-center text-sm text-gray-500">
            {cartData.length} item
            {cartData.length !== 1 ? "s" : ""} in your cart
          </p>
        )}

      </div>

      {/* Empty Cart */}
      {cartData.length === 0 ? (
        <div className="flex min-h-[55vh] items-center justify-center">

          <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">

            {/* Icon */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <FiShoppingCart className="text-4xl text-primary" />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              Your Cart is Empty
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
              Looks like you haven't added anything to your cart yet.
              Explore our products and find something you love.
            </p>

            <NavLink
              to="/product"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 font-semibold text-white transition duration-300 hover:bg-primaryHover"
            >
              Start Shopping
            </NavLink>

          </div>

        </div>
      ) : (
        <>
          {/* Back to Products */}
          <NavLink
            to="/product"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-primary"
          >
            <FiArrowLeft />
            Continue Shopping
          </NavLink>

          {/* Cart Content */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">

            {/* Cart Items */}
            <div className="flex min-w-0 flex-1 flex-col gap-4">

              {cartData.map((item) => (
                <CartItem
                  key={item.cartItemId}
                  cartData={cartData}
                  setCartData={setCartData}
                  itemData={item}
                />
              ))}

            </div>

            {/* Checkout */}
            <CartCheckOut
              cartData={cartData}
              setCartData={setCartData}
            />

          </div>
        </>
      )}

    </main>
  );
};

export default CartScreen;