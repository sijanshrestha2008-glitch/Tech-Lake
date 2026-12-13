import React from "react";

const ProductInput = ({
  title,
  type,
  error,
  errorMessage,
  newProduct,
  setNewProduct,
  field,
}) => {
  return (
    <div className="w-full space-y-2">
      <label className="block text-sm font-semibold text-gray-600">
        {title}
      </label>

      <input
        value={newProduct[field]}
        type={type}
        min={type === "number" ? "0" : undefined}
        onChange={(e) =>
          setNewProduct({
            ...newProduct,
            [field]: e.target.value,
          })
        }
        className={`w-full rounded-lg border bg-white px-4 py-3 text-gray-800 outline-none transition duration-300 placeholder:text-gray-400 ${
          error && newProduct[field] === ""
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20"
        }`}
      />

      {error && newProduct[field] === "" && (
        <p className="text-sm italic text-red-500">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default ProductInput;