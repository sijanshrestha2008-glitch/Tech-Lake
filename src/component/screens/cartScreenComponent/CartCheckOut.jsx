import React from "react";
import { NavLink } from "react-router";
import { FiArrowRight, FiShoppingBag } from "react-icons/fi";

const calculateTotal = (cartData) => {
  return cartData.reduce((total, item) => {
    const price = item.selectedVariant
      ? item.selectedVariant.price
      : item.price;
    return total + Number(price) * Number(item.quantity);
  }, 0);
};

const CartCheckOut = ({ cartData }) => {
  const total = calculateTotal(cartData);

  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:w-[35%] xl:w-[30%]">

      {/* Header */}
      <div className="mb-5 flex items-center gap-3 border-b border-gray-200 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <FiShoppingBag className="text-xl text-primary" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Order Summary
          </h2>

          <p className="text-xs text-gray-500">
            {cartData.length} item{cartData.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="max-h-72 space-y-4 overflow-y-auto pr-1">

        {cartData.map((item) => {
          const price = item.selectedVariant
            ? item.selectedVariant.price
            : item.price;

          return (
            <div
              key={item.cartItemId}
              className="flex items-start justify-between gap-3"
            >
              {/* Product */}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-gray-800">
                  {item.productName}
                </p>

                {/* Variant Info */}
                {item.selectedVariant && (
                  <p className="mt-1 truncate text-xs text-gray-500">
                    {item.selectedVariant.variantName}
                  </p>
                )}

                <p className="mt-1 text-xs text-gray-500">
                  Quantity: {item.quantity}
                </p>
              </div>

              {/* Price */}
              <p className="whitespace-nowrap text-sm font-semibold text-gray-800">
                Rs. {Number(price) * Number(item.quantity)}
              </p>
            </div>
          );
        })}

      </div>

      {/* Divider */}
      <div className="my-5 border-t border-dashed border-gray-300" />

      {/* Subtotal */}
      <div className="space-y-3">

        <div className="flex justify-between text-sm text-gray-500">
          <span>Subtotal</span>
          <span>Rs. {total}</span>
        </div>

        <div className="flex justify-between text-sm text-gray-500">
          <span>Delivery</span>
          <span className="font-medium text-green-600">
            Free
          </span>
        </div>

      </div>

      {/* Total */}
      <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4">
        <span className="text-lg font-bold text-gray-900">
          Total
        </span>

        <span className="text-xl font-bold text-primary">
          Rs. {total}
        </span>
      </div>

      {/* Checkout */}
      <NavLink
        to="/checkout"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition duration-300 hover:bg-primaryHover"
      >
        Proceed to Checkout
        <FiArrowRight className="text-lg" />
      </NavLink>

      {/* Continue Shopping */}
      <NavLink
        to="/product"
        className="mt-3 block text-center text-sm font-medium text-gray-500 transition hover:text-primary"
      >
        Continue Shopping
      </NavLink>

    </div>
  );
};

export default CartCheckOut;

export { calculateTotal };