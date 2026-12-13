import React, { useEffect, useState } from "react";
import ProductCard from "../product/ProductCard";
import { NavLink, useLocation } from "react-router";
import { db } from "../../fireBaseConfig";
import { collection, getDocs, query, where } from "firebase/firestore";
import { FiArrowLeft, FiPackage } from "react-icons/fi";

const ProductScreen = () => {
  const location = useLocation();

  const categoryData = location.state?.items;
  const category = categoryData?.category;

  const [productsData, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const readData = async () => {
    if (!category) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(false);

      const queryData = query(
        collection(db, "Product"),
        where("category", "==", category)
      );

      const querySnapshot = await getDocs(queryData);

      const productList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProductData(productList);
    } catch (error) {
      console.log("Error getting products:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    readData();
  }, [category]);

  /* No category selected */
  if (!category) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
        <div className="text-center">

          <FiPackage className="mx-auto text-5xl text-primary" />

          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Category Not Found
          </h1>

          <p className="mt-2 text-gray-500">
            Please select a category to view products.
          </p>

          <NavLink
            to="/"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-primaryHover"
          >
            <FiArrowLeft />
            Back to Home
          </NavLink>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 md:px-10 lg:px-20">

      {/* Back */}
      <NavLink
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-primary"
      >
        <FiArrowLeft />
        Back to Home
      </NavLink>

      {/* Header */}
      <div className="mb-10 text-center">

        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Tech Lake
        </p>

        <h1 className="mt-2 text-3xl font-bold capitalize text-gray-900 md:text-4xl">
          {categoryData.title}
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 md:text-base">
          {categoryData.description}
        </p>

      </div>

      {/* Loading */}
      {loading && (
        <div className="flex min-h-[40vh] flex-col items-center justify-center">

          <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-primary" />

          <p className="mt-4 font-semibold text-gray-700">
            Loading products...
          </p>

          <p className="text-sm text-gray-500">
            Please wait
          </p>

        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">

          <h2 className="text-2xl font-bold text-gray-900">
            Something went wrong
          </h2>

          <p className="mt-2 text-gray-500">
            We couldn't load the products.
          </p>

          <button
            onClick={readData}
            className="mt-5 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-primaryHover"
          >
            Try Again
          </button>

        </div>
      )}

      {/* No Products */}
      {!loading && !error && productsData.length === 0 && (
        <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">

          <FiPackage className="text-5xl text-gray-300" />

          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            No Products Found
          </h2>

          <p className="mt-2 text-gray-500">
            There are currently no products in this category.
          </p>

        </div>
      )}

      {/* Products */}
      {!loading && !error && productsData.length > 0 && (
        <>
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              {productsData.length} product
              {productsData.length !== 1 ? "s" : ""} available
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {productsData.map((item) => (
              <ProductCard
                key={item.id}
                data={item}
              />
            ))}
          </div>
        </>
      )}

    </main>
  );
};

export default ProductScreen;