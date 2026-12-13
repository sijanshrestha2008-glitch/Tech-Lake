import React, { useState } from "react";
import ProductInput from "./ProductInput";
import TextAreaInput from "./TextAreaInput";
import PlainButton from "../buttons/PlainButton";
import VariantInput from "./VariantInput";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../fireBaseConfig";
import AddImage from "../../CloudinaryImage/AddImage";

const AddProduct = () => {
  const [newProduct, setNewProduct] = useState({
    category: "",
    productName: "",
    rating: "",
    feature: "",
    description: "",
    image: [],
    variants: [],
  });

  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const addProductDB = async () => {
    if (
      newProduct.productName.trim() === "" ||
      newProduct.feature.trim() === "" ||
      newProduct.description.trim() === "" ||
      newProduct.image.length === 0 ||
      newProduct.variants.length === 0
    ) {
      setError(true);
      return;
    }

    try {
      setLoading(true);

      // Get the base price from first variant for display purposes
      const basePrice = newProduct.variants[0].price;

      await addDoc(collection(db, "Product"), {
        productName: newProduct.productName.trim(),
        rating: newProduct.rating,
        category: newProduct.category,
        feature: newProduct.feature.trim(),
        description: newProduct.description.trim(),
        image: newProduct.image,
        variants: newProduct.variants,
        price: basePrice, // Store base price for sorting/filtering
      });

      alert("Product added successfully!");

      setError(false);

      setNewProduct({
        category: "",
        productName: "",
        rating: "",
        feature: "",
        description: "",
        image: [],
        variants: [],
      });
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Product could not be added.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-1 flex-col overflow-y-auto bg-slate-50 px-4 py-6 md:px-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-center text-2xl font-bold text-gray-900 md:text-3xl">
          Add Product
        </h1>

        <p className="mt-2 text-center text-sm text-gray-500">
          Add a new product to your Tech Lake store.
        </p>
      </div>

      {/* Form */}
      <div className="mx-auto w-full max-w-5xl rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-8">

        {/* Product Name + Rating */}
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
        <div className="mt-6">
          <label className="mb-2 block text-sm font-medium text-gray-600">
            Category
          </label>

          <select
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                category: e.target.value,
                variants: [],
              })
            }
            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="smartphones">Smartphones</option>
            <option value="laptops">Laptops</option>
            <option value="tablets">Tablets</option>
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
            type="string"
          />

          <TextAreaInput
            error={error}
            errorMessage="Please provide product description"
            field="description"
            newProduct={newProduct}
            setNewProduct={setNewProduct}
            title="Description"
            type="string"
          />

        </div>

        {/* Images */}
        <div className="mt-6">
          <AddImage
            newProduct={newProduct}
            setNewProduct={setNewProduct}
          />

          {error && newProduct.image.length === 0 && (
            <p className="mt-2 text-sm text-red-500">
              Please add at least one product image.
            </p>
          )}
        </div>

        {/* Variants Input */}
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

        {error && newProduct.variants.length === 0 && (
          <p className="mt-4 text-sm text-red-500">
            Please add at least one variant to continue.
          </p>
        )}

        {/* Submit */}
        <div className="mt-8 flex justify-center">
          <PlainButton
            title={loading ? "Adding Product..." : "Add Product"}
            onClick={addProductDB}
          />
        </div>

      </div>
    </div>
  );
};

export default AddProduct;