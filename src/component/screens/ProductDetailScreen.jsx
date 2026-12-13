import React from "react";
import { NavLink, useLocation } from "react-router";
import { FiArrowLeft } from "react-icons/fi";

import ImageComponent from "./productDetailComponent/ImageComponent";
import ProductInformation from "./productDetailComponent/ProductInformation";
import ProductDescription from "./productDetailComponent/ProductDescription";

const ProductDetailScreen = () => {
  const location = useLocation();
  const data = location.state?.data;

  // Prevent error if product data is missing
  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Product Not Found
          </h1>

          <p className="mt-2 text-gray-500">
            Sorry, we couldn't find this product.
          </p>

          <NavLink
            to="/product"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-primaryHover"
          >
            <FiArrowLeft />
            Back to Products
          </NavLink>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 md:px-10 lg:px-20">

      {/* Back Button */}
      <NavLink
        to="/product"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-primary"
      >
        <FiArrowLeft />
        Back to Products
      </NavLink>

      {/* Product Main Section */}
      <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:p-6 lg:p-8">

        <div className="flex flex-col gap-8 lg:flex-row">

          {/* Product Images */}
          <div className="w-full lg:w-1/2">
            <ImageComponent data={data} />
          </div>

          {/* Product Information */}
          <div className="w-full lg:w-1/2">
            <ProductInformation data={data} />
          </div>

        </div>

      </section>

      {/* Description */}
      <ProductDescription data={data} />

    </main>
  );
};

export default ProductDetailScreen;