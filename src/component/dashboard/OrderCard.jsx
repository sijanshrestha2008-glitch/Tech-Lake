import React from "react";
import PlainButton from "../buttons/PlainButton";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../../fireBaseConfig";

const OrderCard = ({ data }) => {
  const actual = JSON.parse(data.kot);

  const completeOrder = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to mark this order as completed?"
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "order", id));

      alert("Order completed successfully");

      window.location.reload();
    } catch (error) {
      console.error("Error completing order:", error);
      alert("Order could not be completed");
    }
  };

  return (
    <div className="flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:shadow-lg">

      {/* Header */}
      <div className="flex items-center justify-between bg-slate-950 px-5 py-4">
        <div>
          <h2 className="text-lg font-bold text-white">
            Order Details
          </h2>

          <p className="text-xs text-gray-400">
            Tech Lake Order
          </p>
        </div>

        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          Pending
        </span>
      </div>

      {/* Customer Information */}
      <div className="p-5">

        <h3 className="mb-3 text-base font-bold text-gray-800">
          Customer Information
        </h3>

        <div className="space-y-2 rounded-xl bg-slate-50 p-4 text-sm">

          <div className="flex gap-2">
            <span className="font-semibold text-gray-600">
              Name:
            </span>

            <span className="text-gray-800">
              {actual.orderData.firstName}{" "}
              {actual.orderData.lastName}
            </span>
          </div>

          <div className="flex gap-2">
            <span className="font-semibold text-gray-600">
              Contact:
            </span>

            <span className="text-gray-800">
              {actual.orderData.contactNumber}
            </span>
          </div>

          <div className="flex gap-2">
            <span className="font-semibold text-gray-600">
              Address:
            </span>

            <span className="text-gray-800">
              {actual.orderData.city},{" "}
              {actual.orderData.street}
            </span>
          </div>

          {actual.orderData.addressDescription && (
            <div className="flex flex-col gap-1">
              <span className="font-semibold text-gray-600">
                Address Details:
              </span>

              <span className="text-gray-800">
                {actual.orderData.addressDescription}
              </span>
            </div>
          )}

        </div>

        {/* Products */}
        <h3 className="mb-3 mt-6 text-base font-bold text-gray-800">
          Ordered Products
        </h3>

        <div className="overflow-hidden rounded-xl border border-gray-200">

          {/* Table Header */}
          <div className="grid grid-cols-[1fr_70px_80px] bg-slate-100 px-3 py-2 text-xs font-bold text-gray-600">
            <span>Product</span>
            <span className="text-center">Qty</span>
            <span className="text-right">Price</span>
          </div>

          {/* Products */}
          {actual.cartData.map((item, index) => (
            <div
              key={item.id || index}
              className="grid grid-cols-[1fr_70px_80px] border-t border-gray-200 px-3 py-3 text-sm"
            >
              <span className="truncate font-medium text-gray-800">
                {item.name || item.productName}
              </span>

              <span className="text-center text-gray-600">
                {item.quantity}
              </span>

              <span className="text-right font-semibold text-primary">
                Rs. {item.price}
              </span>
            </div>
          ))}

        </div>

        {/* Total */}
        <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
          <span className="font-semibold text-gray-600">
            Total
          </span>

          <span className="text-xl font-bold text-primary">
            Rs.{" "}
            {actual.cartData.reduce(
              (total, item) =>
                total + Number(item.price) * Number(item.quantity),
              0
            )}
          </span>
        </div>

        {/* Complete Order */}
        <div className="mt-5">
          <PlainButton
            title="Order Completed"
            onClick={() => completeOrder(data.id)}
          />
        </div>

      </div>
    </div>
  );
};

export default OrderCard;