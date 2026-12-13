import React, { useState, useEffect } from "react";
import { FiAlertCircle } from "react-icons/fi";

const VariantSelector = ({ product, onVariantSelect }) => {
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [error, setError] = useState("");

  // Get available options for this category
  const getAvailableOptions = () => {
    const options = new Set();
    product.variants?.forEach((variant) => {
      if (variant.color) options.add("color");
      if (variant.ram) options.add("ram");
      if (variant.storage) options.add("storage");
      if (variant.processor) options.add("processor");
    });
    return Array.from(options);
  };

  // Get unique values for each option
  const getOptionValues = (option) => {
    const values = new Set();
    product.variants?.forEach((variant) => {
      if (variant[option]) {
        values.add(variant[option]);
      }
    });
    return Array.from(values).sort();
  };

  // Find matching variant based on selected options
  useEffect(() => {
    if (Object.keys(selectedOptions).length === 0) {
      setSelectedVariant(null);
      onVariantSelect(null);
      return;
    }

    const availableOptions = getAvailableOptions();
    const matching = product.variants?.find((variant) => {
      return availableOptions.every(
        (option) => variant[option] === selectedOptions[option]
      );
    });

    if (matching) {
      setSelectedVariant(matching);
      setError("");
      onVariantSelect(matching);
    } else {
      setSelectedVariant(null);
      setError("This combination is not available");
      onVariantSelect(null);
    }
  }, [selectedOptions, product]);

  // Handle option change
  const handleOptionChange = (option, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [option]: value,
    }));
  };

  const availableOptions = getAvailableOptions();

  // If no variants, show message
  if (!product.variants || product.variants.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 rounded-xl bg-slate-50 p-4">
      <h2 className="mb-4 text-lg font-bold text-gray-900">Select Options</h2>

      {/* Options */}
      <div className="space-y-4">
        {availableOptions.map((option) => (
          <div key={option}>
            <label className="mb-2 block text-sm font-semibold capitalize text-gray-600">
              {option === "ram" ? "RAM" : option === "storage" ? "Storage" : option}
            </label>

            <div className="flex flex-wrap gap-2">
              {getOptionValues(option).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => handleOptionChange(option, value)}
                  className={`rounded-lg border-2 px-4 py-2 text-sm font-medium transition ${
                    selectedOptions[option] === value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-gray-300 bg-white text-gray-700 hover:border-primary"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          <FiAlertCircle className="shrink-0 text-base" />
          <span>{error}</span>
        </div>
      )}

      {/* Selected Variant Info */}
      {selectedVariant && (
        <div className="mt-4 space-y-3 border-t border-gray-200 pt-4">
          {/* Price */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Price</span>
            <span className="text-xl font-bold text-primary">
              Rs. {selectedVariant.price}
            </span>
          </div>

          {/* Stock Status */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Availability</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                selectedVariant.stock > 0
                  ? "bg-green-50 text-green-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {selectedVariant.stock > 0
                ? `In Stock (${selectedVariant.stock})`
                : "Out of Stock"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default VariantSelector;
