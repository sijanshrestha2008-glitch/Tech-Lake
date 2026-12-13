import React, { useState } from "react";
import { FaStar } from "react-icons/fa6";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import UpdateProduct from "./UpdateProduct";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../../fireBaseConfig";

const EditProductCard = ({ data }) => {
  const [show, setShow] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const deleteProduct = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${data.productName}"?`
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      await deleteDoc(doc(db, "Product", data.id));

      alert("Product deleted successfully");

      window.location.reload();
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Product could not be deleted");
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

        {/* Product Image */}
        <div className="relative flex h-52 items-center justify-center overflow-hidden bg-slate-50">
          <img
            src={data.image?.[0]}
            alt={data.productName}
            className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
          />

          {/* Category */}
          <span className="absolute left-3 top-3 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold capitalize text-primary">
            {data.category}
          </span>
        </div>

        {/* Product Information */}
        <div className="p-5">

          {/* Name */}
          <h2 className="truncate text-lg font-bold text-gray-800">
            {data.productName}
          </h2>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1">
            <FaStar className="text-primary" />

            <span className="text-sm font-medium text-gray-600">
              {data.rating}/5
            </span>
          </div>

          {/* Price */}
          <div className="mt-3">
            <span className="text-xl font-bold text-primary">
              Rs. {data.price}
            </span>
          </div>

          {/* Buttons */}
          <div className="mt-5 flex gap-3">

            {/* Edit */}
            <button
              type="button"
              onClick={() => setShow(true)}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary transition duration-300 hover:bg-primary hover:text-white"
            >
              <FiEdit />
              Edit
            </button>

            {/* Delete */}
            <button
              type="button"
              onClick={deleteProduct}
              disabled={deleting}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiTrash2 />
              {deleting ? "Deleting..." : "Delete"}
            </button>

          </div>

        </div>
      </div>

      {/* Update Product Modal */}
      {show && (
        <UpdateProduct
          productData={data}
          show={show}
          setShow={setShow}
        />
      )}
    </>
  );
};

export default EditProductCard;