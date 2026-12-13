import React from "react";

const ProductDescription = ({ data }) => {
  return (
    <section className="my-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      
      {/* Heading */}
      <div className="mb-5 flex items-center gap-3">
        <div className="h-7 w-1 rounded-full bg-primary" />

        <h2 className="text-2xl font-bold text-gray-900">
          Product Description
        </h2>
      </div>

      {/* Description */}
      <p className="whitespace-pre-wrap text-sm font-medium leading-7 text-gray-600 md:text-base">
        {data.description}
      </p>

    </section>
  );
};

export default ProductDescription;