import React, { useState } from "react";
import { IoMdCart } from "react-icons/io";
import { FiAlertCircle } from "react-icons/fi";

const AddToCart = ({ data, selectedVariant }) => {
  const [added, setAdded] = useState(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    // If product has variants, check if this specific variant is added
    if (data.variants && data.variants.length > 0) {
      return false; // Always show add button when variants exist (check will be done on add)
    }
    // For products without variants, check by product ID
    return cart.some((item) => item.id === data.id);
  });

  const [error, setError] = useState("");

  const addToCart = () => {
    // If product has variants, require selection
    if (data.variants && data.variants.length > 0) {
      if (!selectedVariant) {
        setError("Please select variant options before adding to cart");
        return;
      }

      // Check if variant is in stock
      if (selectedVariant.stock <= 0) {
        setError("This variant is out of stock");
        return;
      }
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Create a unique identifier for the cart item
    const cartItemId = selectedVariant
      ? `${data.id}-${selectedVariant.variantName}`
      : data.id;

    const existingProduct = cart.find((item) => item.cartItemId === cartItemId);

    if (existingProduct) {
      setAdded(true);
      return;
    }

    const product = {
      ...data,
      cartItemId, // Unique identifier combining product and variant
      quantity: 1,
      selectedVariant: selectedVariant || null,
    };

    // If product has variants, remove the base price since it comes from variant
    if (data.variants && data.variants.length > 0) {
      delete product.price;
    }

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    setAdded(true);
    setError("");
  };

  return (
    <div className="space-y-2">
      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          <FiAlertCircle className="shrink-0 text-base" />
          <span>{error}</span>
        </div>
      )}

      {/* Button */}
      <button
        type="button"
        onClick={addToCart}
        className={`flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-white transition duration-300 ${
          added
            ? "bg-gray-500 hover:bg-gray-600"
            : "bg-primary hover:bg-primaryHover"
        }`}
      >
        <IoMdCart className="text-xl" />

        <span>{added ? "Added" : "Add to Cart"}</span>
      </button>
    </div>
  );
};

export default AddToCart;