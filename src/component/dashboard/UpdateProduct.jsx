import React, { useState } from "react";
import ProductInput from "./ProductInput";
import TextAreaInput from "./TextAreaInput";
import PlainButton from "../buttons/PlainButton";
import VariantInput from "./VariantInput";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../fireBaseConfig";
import { IoArrowBackOutline } from "react-icons/io5";
import AddImage from "../../CloudinaryImage/AddImage";

const UpdateProduct = ({ productData, show, setShow }) => {
  const [newProduct, setNewProduct] = useState({
    ...productData,
    category: productData.category || "",
    variants: productData.variants || [],
  });

  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateProductDB = async () => {
    if (
      newProduct.productName.trim() === "" ||
      newProduct.category === "" ||
      newProduct.rating === "" ||
      newProduct.feature.trim() === "" ||
      newProduct.description.trim() === "" ||
      newProduct.image.length === 0
    ) {
      setError(true);
      return;
    }

    try {
      setLoading(true);

      const productRef = doc(db, "Product", newProduct.id);

      // Get the base price from first variant
      const basePrice = newProduct.variants[0].price;

      await updateDoc(productRef, {
        productName: newProduct.productName.trim(),
        rating: newProduct.rating,
        category: newProduct.category,
        feature: newProduct.feature.trim(),
        description: newProduct.description.trim(),
        image: newProduct.image,
        variants: newProduct.variants,
        price: basePrice, // Store base price for sorting/filtering
      });

      alert("Product updated successfully");

      setError(false);
      setShow(false);

      window.location.reload();
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Product could not be updated");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 ${
        show ? "flex" : "hidden"
      } flex-col overflow-y-auto bg-slate-50`}
    >
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center border-b border-gray-200 bg-white px-4 py-4 shadow-sm md:px-8">

        <button
          type="button"
          onClick={() => setShow(false)}
          className="mr-4 rounded-lg p-2 text-gray-600 transition hover:bg-primary hover:text-white"
        >
          <IoArrowBackOutline className="text-xl" />
        </button>

        <div>
          <h1 className="text-xl font-bold text-gray-900 md:text-2xl">
            Update Product
          </h1>

          <p className="text-xs text-gray-500 md:text-sm">
            Update product information for Tech Lake.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-8">

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-8">

          {/* Name + Rating */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <ProductInput
              title="Product Name"
              error={error}
              errorMessage="Please enter product name"
              type="text"
              newProduct={newProduct}
              setNewProduct={setNewProduct}
              field="productName"
            />

            <ProductInput
              title="Product Rating"
              error={error}
              errorMessage="Please enter product rating"
              type="number"
              newProduct={newProduct}
              setNewProduct={setNewProduct}
              field="rating"
            />
          </div>

          {/* Category */}
          <div className="mt-6 w-full space-y-2">
            <label className="block text-sm font-semibold text-gray-600">
              Category
            </label>

            <select
              value={newProduct.category}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  category: e.target.value,
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option value="">Select Category</option>
              <option value="smartphones">
                Smartphones
              </option>

              <option value="laptops">
                Laptops
              </option>

              <option value="tablets">
                Tablets
              </option>
            </select>
          </div>

          {/* Features + Description */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">

            <TextAreaInput
              error={error}
              errorMessage="Please provide product features"
              field="feature"
              newProduct={newProduct}
              setNewProduct={setNewProduct}
              title="Features"
            />

            <TextAreaInput
              error={error}
              errorMessage="Please provide product description"
              field="description"
              newProduct={newProduct}
              setNewProduct={setNewProduct}
              title="Description"
            />

          </div>

          {/* Images */}
          <div className="mt-6">
            <AddImage
              newProduct={newProduct}
              setNewProduct={setNewProduct}
              updated={true}
            />

            {error && newProduct.image.length === 0 && (
              <p className="mt-2 text-sm text-red-500">
                Please add at least one product image.
              </p>
            )}
          </div>

          {/* Variants */}
          <VariantInput
            variants={newProduct.variants}
            setVariants={(variants) =>
              setNewProduct({
                ...newProduct,
                variants,
              })
            }
            category={newProduct.category}
          />

          {/* Update Button */}
          <div className="mt-8 flex justify-center">
            <PlainButton
              title={loading ? "Updating Product..." : "Update Product"}
              onClick={updateProductDB}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default UpdateProduct;