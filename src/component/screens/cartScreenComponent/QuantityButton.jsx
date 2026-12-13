import React from "react";
import { IoMdAdd } from "react-icons/io";
import { MdOutlineRemove } from "react-icons/md";
import { FiTrash2 } from "react-icons/fi";

const QuantityButton = ({ cartData, setCartData, itemData }) => {
  const updateCart = (newQuantity) => {
    if (newQuantity <= 0) {
      const updatedCart = cartData.filter(
        (item) => item.cartItemId !== itemData.cartItemId
      );

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      setCartData(updatedCart);
      return;
    }

    const updatedCart = cartData.map((item) =>
      item.cartItemId === itemData.cartItemId
        ? {
            ...item,
            quantity: newQuantity,
          }
        : item
    );

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartData(updatedCart);
  };

  const addQuantity = () => {
    updateCart(Number(itemData.quantity) + 1);
  };

  const removeQuantity = () => {
    updateCart(Number(itemData.quantity) - 1);
  };

  const deleteCart = () => {
    const updatedCart = cartData.filter(
      (item) => item.cartItemId !== itemData.cartItemId
    );

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartData(updatedCart);
  };

  return (
    <div className="flex items-center gap-2">

      {/* Quantity Selector */}
      <div className="flex overflow-hidden rounded-lg border border-gray-300 bg-white">

        {/* Minus */}
        <button
          type="button"
          onClick={removeQuantity}
          className="flex h-9 w-9 items-center justify-center text-gray-600 transition hover:bg-gray-100 hover:text-primary"
        >
          <MdOutlineRemove className="text-lg" />
        </button>

        {/* Quantity */}
        <div className="flex h-9 min-w-10 items-center justify-center border-x border-gray-300 px-2 text-sm font-bold text-gray-800">
          {itemData.quantity}
        </div>

        {/* Plus */}
        <button
          type="button"
          onClick={addQuantity}
          className="flex h-9 w-9 items-center justify-center text-gray-600 transition hover:bg-primary hover:text-white"
        >
          <IoMdAdd className="text-lg" />
        </button>

      </div>

      {/* Delete */}
      <button
        type="button"
        onClick={deleteCart}
        title="Remove from cart"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500"
      >
        <FiTrash2 />
      </button>

    </div>
  );
};

export default QuantityButton;