import React from "react";
import { FaStar } from "react-icons/fa6";
import { FiTrash2 } from "react-icons/fi";
import QuantityButton from "./QuantityButton";

const CartItem = ({ cartData, setCartData, itemData }) => {
  // Get the display price (either from selected variant or base price)
  const displayPrice = itemData.selectedVariant
    ? itemData.selectedVariant.price
    : itemData.price;

  return (
    <div className="group flex w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">

      {/* Product Image */}
      <div className="flex h-32 w-32 shrink-0 items-center justify-center bg-slate-50 sm:h-36 sm:w-36">
        <img
          src={itemData.image?.[0]}
          alt={itemData.productName}
          className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-4">

        {/* Top */}
        <div className="flex items-start justify-between gap-3">

          <div className="min-w-0">
            <h2 className="truncate text-base font-bold text-gray-900 sm:text-lg">
              {itemData.productName}
            </h2>

            {/* Variant Info */}
            {itemData.selectedVariant && (
              <div className="mt-2 space-y-1 text-xs text-gray-600">
                {itemData.selectedVariant.color && (
                  <p>Color: <span className="font-semibold">{itemData.selectedVariant.color}</span></p>
                )}
                {itemData.selectedVariant.ram && (
                  <p>RAM: <span className="font-semibold">{itemData.selectedVariant.ram}</span></p>
                )}
                {itemData.selectedVariant.storage && (
                  <p>Storage: <span className="font-semibold">{itemData.selectedVariant.storage}</span></p>
                )}
                {itemData.selectedVariant.processor && (
                  <p>Processor: <span className="font-semibold">{itemData.selectedVariant.processor}</span></p>
                )}
              </div>
            )}

            {/* Rating */}
            <div className="mt-2 flex items-center gap-1">
              <div className="flex gap-0.5">
                {Array.from(
                  { length: Number(itemData.rating) },
                  (_, index) => (
                    <FaStar
                      key={index}
                      className="text-sm text-primary"
                    />
                  )
                )}
              </div>

              <span className="text-xs text-gray-400">
                ({itemData.rating})
              </span>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

          {/* Price */}
          <div>
            <p className="text-lg font-bold text-primary sm:text-xl">
              Rs. {displayPrice}
            </p>

            <p className="text-xs text-gray-400">
              per item
            </p>
          </div>

          {/* Quantity */}
          <QuantityButton
            cartData={cartData}
            setCartData={setCartData}
            itemData={itemData}
          />

        </div>
      </div>
    </div>
  );
};

export default CartItem;