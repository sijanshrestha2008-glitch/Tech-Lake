import React from "react";

const TextAreaInput = ({
  title,
  error,
  errorMessage,
  newProduct,
  setNewProduct,
  field,
}) => {
  const hasError = error && !newProduct[field]?.trim();

  return (
    <div className="w-full space-y-2">
      <label className="block text-sm font-semibold text-gray-600">
        {title}
      </label>

      <textarea
        value={newProduct[field] || ""}
        onChange={(e) =>
          setNewProduct({
            ...newProduct,
            [field]: e.target.value,
          })
        }
        className={`h-48 w-full resize-none rounded-lg border bg-white px-4 py-3 text-gray-800 outline-none transition duration-300 placeholder:text-gray-400 ${
          hasError
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20"
        }`}
        placeholder={`Enter ${title.toLowerCase()}...`}
      />

      {hasError && (
        <p className="text-sm italic text-red-500">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default TextAreaInput;