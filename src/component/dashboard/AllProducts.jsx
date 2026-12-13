import { collection, getDocs, query } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { db } from "../../fireBaseConfig";
import EditProductCard from "./EditProductCard";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const readData = async () => {
    try {
      const queryData = query(collection(db, "Product"));
      const querySnapshot = await getDocs(queryData);

      const productList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(productList);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    readData();
  }, []);

  return (
    <div className="flex min-h-full w-full flex-1 flex-col bg-slate-50 p-4 md:p-6">

      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            All Products
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage all products available in your Tech Lake store.
          </p>
        </div>

        {!loading && (
          <div className="rounded-lg bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            {products.length} Products
          </div>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex min-h-60 flex-1 items-center justify-center">
          <div className="text-lg font-semibold text-gray-500">
            Loading products...
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && products.length === 0 && (
        <div className="flex min-h-60 flex-1 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white">
          <div className="text-center">
            <p className="text-xl font-semibold text-gray-600">
              No Products Found
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Add a product to see it here.
            </p>
          </div>
        </div>
      )}

      {/* Products */}
      {!loading && products.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((item) => (
            <EditProductCard
              key={item.id}
              data={item}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllProducts;