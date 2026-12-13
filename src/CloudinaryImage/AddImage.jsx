import React, { useState } from "react";
import PlainButton from "../component/buttons/PlainButton";

const AddImage = ({ newProduct, setNewProduct, updated = false }) => {
  console.log("newproduct", newProduct);

  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  // Compress and resize image if necessary
  const compressImage = (file, maxSizeMB = 5) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (event) => {
        const img = new Image();

        img.onload = () => {
          const canvas = document.createElement("canvas");

          let width = img.width;
          let height = img.height;

          // Maximum dimensions
          const MAX_WIDTH = 2000;
          const MAX_HEIGHT = 2000;

          // Resize while maintaining aspect ratio
          if (width > MAX_WIDTH || height > MAX_HEIGHT) {
            const ratio = Math.min(MAX_WIDTH / width, MAX_HEIGHT / height);

            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");

          ctx.drawImage(img, 0, 0, width, height);

          // Start with high quality
          let quality = 0.9;

          const compress = () => {
            canvas.toBlob(
              (blob) => {
                if (!blob) {
                  reject(new Error("Failed to compress image."));
                  return;
                }

                // If image is under 5MB, return it
                if (blob.size <= maxSizeMB * 1024 * 1024) {
                  const compressedFile = new File([blob], file.name, {
                    type: "image/jpeg",
                    lastModified: Date.now(),
                  });

                  resolve(compressedFile);
                  return;
                }

                // Reduce quality
                quality -= 0.1;

                // If quality is still acceptable, try again
                if (quality >= 0.3) {
                  compress();
                } else {
                  // Reduce dimensions further
                  canvas.width = Math.round(canvas.width * 0.8);
                  canvas.height = Math.round(canvas.height * 0.8);

                  const newCtx = canvas.getContext("2d");

                  newCtx.drawImage(img, 0, 0, canvas.width, canvas.height);

                  quality = 0.8;
                  compress();
                }
              },
              "image/jpeg",
              quality,
            );
          };

          compress();
        };

        img.onerror = () => {
          reject(new Error("Unable to process this image."));
        };

        img.src = event.target.result;
      };

      reader.onerror = () => {
        reject(new Error("Failed to read image."));
      };

      reader.readAsDataURL(file);
    });
  };

  const uploadImage = async (file) => {
    if (!file) return;

    setError("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    setUploading(true);

    try {
      let imageToUpload = file;

      // Automatically compress images larger than 5MB
      if (file.size > 5 * 1024 * 1024) {
        setError("");

        imageToUpload = await compressImage(file);

        console.log(
          `Original size: ${(file.size / 1024 / 1024).toFixed(2)} MB`,
        );

        console.log(
          `Compressed size: ${(imageToUpload.size / 1024 / 1024).toFixed(
            2,
          )} MB`,
        );

        // If compression was not enough
        if (imageToUpload.size > 5 * 1024 * 1024) {
          throw new Error(
            "Unable to compress the image below 5MB. Please select a smaller image.",
          );
        }
      }

      const formData = new FormData();

      formData.append("file", imageToUpload);

      formData.append(
        "upload_preset",
        import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
      );

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${
          import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
        }/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error?.message || "Image upload failed.");
      }

      const newImage = {
        url: data.secure_url,
        public_id: data.public_id,
      };

      setNewProduct((prev) => ({
        ...prev,
        image: [...(prev.image || []), newImage],
      }));
    } catch (err) {
      console.error("Cloudinary upload error:", err);

      setError(err.message || "Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index) => {
    setNewProduct((prev) => ({
      ...prev,
      image: (prev.image || []).filter((_, imageIndex) => imageIndex !== index),
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    uploadImage(file);

    event.target.value = "";
  };

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {(!newProduct?.image || newProduct.image.length === 0) && (
          <span className="text-red-500 font-medium text-sm">
            No Image Added
          </span>
        )}

        {newProduct?.image?.map((image, index) => (
          <div
            key={image.public_id || index}
            className="relative w-32 h-32 rounded-md overflow-hidden border border-slate-300 bg-slate-100"
          >
            <img
              src={image.url}
              alt={`Product ${index + 1}`}
              className="w-full h-full object-cover"
            />

            {updated && (
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 rounded-md"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      <div>
        <input
          type="file"
          accept="image/*"
          disabled={uploading}
          onChange={handleImageChange}
          className="text-sm font-medium p-1 px-2 bg-slate-300 border border-slate-300 rounded-md w-80 cursor-pointer disabled:opacity-50"
        />
      </div>

      {uploading && (
        <div className="text-sm text-blue-500 font-medium">
          Processing and uploading image...
        </div>
      )}

      {error && <div className="text-sm text-red-500 font-medium">{error}</div>}

      {!uploading && !error && (
        <div>
          <span className="text-xs text-slate-500">
            Images larger than 5MB will be automatically compressed.
          </span>
        </div>
      )}
    </div>
  );
};

export default AddImage;
