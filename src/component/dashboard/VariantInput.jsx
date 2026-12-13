import React, { useState } from "react";
import { IoMdAdd, IoMdClose } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import PlainButton from "../buttons/PlainButton";

const VariantInput = ({ variants, setVariants, category }) => {
  const [showForm, setShowForm] = useState(false);
  const [newVariant, setNewVariant] = useState({
    color: "",
    ram: "",
    storage: "",
    processor: "",
    price: "",
    stock: "",
    image: [],
  });
  const [error, setError] = useState("");

  // Get variant fields based on category
  const getVariantFields = () => {
    const baseFields = ["color"];
    if (category === "smartphones" || category === "tablets") {
      return [...baseFields, "ram", "storage"];
    }
    if (category === "laptops") {
      return [...baseFields, "ram", "storage", "processor"];
    }
    return baseFields;
  };

  const getVariantName = () => {
    const variantFields = getVariantFields();
    return variantFields
      .map((field) => newVariant[field])
      .filter((val) => val)
      .join(" / ");
  };

  const addVariant = () => {
    const variantFields = getVariantFields();
    const requiredFields = variantFields.filter((field) => newVariant[field]);

    if (
      requiredFields.length === 0 ||
      newVariant.price === "" ||
      newVariant.stock === ""
    ) {
      setError("Please fill in all required fields (variant options, price, and stock)");
      return;
    }

    if (Number(newVariant.price) <= 0 || Number(newVariant.stock) < 0) {
      setError("Price must be greater than 0 and stock must be non-negative");
      return;
    }

    const variantName = getVariantName();
    const variantToAdd = {
      variantName,
      ...newVariant,
      price: Number(newVariant.price),
      stock: Number(newVariant.stock),
    };

    setVariants([...variants, variantToAdd]);
    setNewVariant({
      color: "",
      ram: "",
      storage: "",
      processor: "",
      price: "",
      stock: "",
      image: [],
    });
    setError("");
    setShowForm(false);
  };

  const removeVariant = (index) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const variantFields = getVariantFields();

  return (
    <div className="mt-6">
      <h2 className="mb-4 flex items-center justify-between text-lg font-bold text-gray-900">
        <span>Product Variants <span className="text-sm font-normal text-gray-500">(Optional)</span></span>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white transition hover:bg-primaryHover"
        >
          <IoMdAdd className="text-lg" />
          Add Variant
        </button>
      </h2>

      {/* Add Variant Form */}
      {showForm && (
        <div className="mb-6 rounded-lg border border-gray-300 bg-slate-50 p-4">
          <div className="space-y-4">
            {/* Variant Options Based on Category */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {variantFields.includes("color") && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Color
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Black"
                    value={newVariant.color}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        color: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              )}

              {variantFields.includes("ram") && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    RAM
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 8GB"
                    value={newVariant.ram}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        ram: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              )}

              {variantFields.includes("storage") && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Storage
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 256GB"
                    value={newVariant.storage}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        storage: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              )}

              {variantFields.includes("processor") && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Processor
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Intel i7"
                    value={newVariant.processor}
                    onChange={(e) =>
                      setNewVariant({
                        ...newVariant,
                        processor: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              )}
            </div>

            {/* Price and Stock */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Price
                </label>
                <input
                  type="number"
                  placeholder="e.g., 50000"
                  value={newVariant.price}
                  onChange={(e) =>
                    setNewVariant({
                      ...newVariant,
                      price: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Stock
                </label>
                <input
                  type="number"
                  placeholder="e.g., 10"
                  value={newVariant.stock}
                  onChange={(e) =>
                    setNewVariant({
                      ...newVariant,
                      stock: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Error */}
            {error && <p className="text-sm text-red-500">{error}</p>}

            {/* Actions */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={addVariant}
                className="flex-1 rounded-lg bg-primary px-4 py-2 font-semibold text-white transition hover:bg-primaryHover"
              >
                Add This Variant
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setError("");
                }}
                className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Variants List */}
      <div className="space-y-3">
        {variants.length === 0 ? (
          <p className="text-sm text-gray-500 italic">
            No variants added yet. (Optional) Add variants for different options like color, RAM, storage, etc.
          </p>
        ) : (
          variants.map((variant, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white p-3 sm:p-4"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-gray-800">
                  {variant.variantName}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Rs. {variant.price} • Stock: {variant.stock}
                </p>
              </div>

              <button
                type="button"
                onClick={() => removeVariant(index)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                title="Delete variant"
              >
                <FiTrash2 />
              </button>
            </div>
          ))
        )}
      </div>

      {variants.length > 0 && (
        <p className="mt-3 text-xs text-gray-500">
          ℹ️ Variants are optional. If added, customers will select their preferred variant when adding to cart.
        </p>
      )}
    </div>
  );
};

export default VariantInput;
