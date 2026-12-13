import React from "react";
import { FaStar } from "react-icons/fa6";
import AddToCart from "../buttons/AddToCart";
import { NavLink } from "react-router";

const ProductCard = ({ data }) => {
  return (
    <NavLink
      to="/product-detail"
      state={{ data }}
      className="group w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
    >
      {/* Product Image */}
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-50">
        <img
          src={data.image[0]}
          alt={data.productName}
          className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105"
        />

        {/* Rating Badge */}
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-sm font-semibold shadow-md">
          <FaStar className="text-primary" />
          <span className="text-gray-700">{data.rating}</span>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4">

        {/* Product Name */}
        <h3 className="truncate text-lg font-semibold text-gray-800 transition duration-300 group-hover:text-primary">
          {data.productName}
        </h3>

        {/* Stars */}
        <div className="mt-2 flex items-center gap-1">
          {Array.from(
            { length: Number(data.rating) },
            (_, index) => (
              <FaStar
                key={index}
                className="text-sm text-primary"
              />
            )
          )}

          <span className="ml-1 text-xs text-gray-500">
            ({data.rating}/5)
          </span>
        </div>

        {/* Price + Cart */}
        <div className="mt-4 flex items-center justify-between gap-3">

          <div className="text-xl font-bold text-primary">
            Rs. {data.price}
          </div>

          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <AddToCart data={data} />
          </div>

        </div>
      </div>
    </NavLink>
  );
};

export default ProductCard;