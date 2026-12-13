import React, { useState } from "react";
import { FaStar } from "react-icons/fa6";
import { FiCheck } from "react-icons/fi";
import AddToCart from "../../buttons/AddToCart";
import VariantSelector from "./VariantSelector";

const ProductInformation = ({ data }) => {
  const [selectedVariant, setSelectedVariant] = useState(null);

  return (
    <div className="flex w-full flex-1 flex-col px-2 md:px-5">

      {/* Category */}
      <p className="mb-2 text-sm font-semibold capitalize text-primary">
        {data.category}
      </p>

      {/* Product Name */}
      <h1 className="text-2xl font-bold leading-tight text-gray-900 md:text-4xl">
        {data.productName}
      </h1>

      {/* Rating */}
      <div className="mt-4 flex items-center gap-3">

        <div className="flex gap-1">
          {Array.from(
            { length: Number(data.rating) },
            (_, index) => (
              <FaStar
                key={index}
                className="text-lg text-primary"
              />
            )
          )}
        </div>

        <span className="text-sm font-medium text-gray-500">
          {data.rating}/5
        </span>

      </div>

      {/* Price - Shows selected variant price or base price */}
      <div className="mt-5 border-y border-gray-200 py-5">
        <p className="text-sm font-medium text-gray-500">
          Price
        </p>

        <p className="mt-1 text-3xl font-bold text-primary">
          Rs. {selectedVariant ? selectedVariant.price : data.price}
        </p>
      </div>

      {/* Features */}
      <div className="mt-6">

        <h2 className="mb-3 text-xl font-bold text-gray-900">
          Key Features
        </h2>

        <div className="space-y-3">
          {data.feature?.split("\n").map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-3 text-sm font-medium text-gray-600"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <FiCheck className="text-sm" />
              </span>

              <span>{feature}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Variant Selector */}
      {data.variants && data.variants.length > 0 && (
        <VariantSelector
          product={data}
          onVariantSelect={setSelectedVariant}
        />
      )}

      {/* Add To Cart */}
      <div className="mt-8">
        <AddToCart data={data} selectedVariant={selectedVariant} />
      </div>

      {/* Extra Information */}
      <div className="mt-6 rounded-xl bg-slate-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FiCheck />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">
              Quality Products
            </p>

            <p className="text-xs text-gray-500">
              Shop with confidence at Tech Lake.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProductInformation;