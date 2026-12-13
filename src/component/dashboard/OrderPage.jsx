import { collection, getDocs, query } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { db } from "../../fireBaseConfig";
import OrderCard from "./OrderCard";

const OrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const readData = async () => {
    try {
      const queryData = query(collection(db, "order"));
      const querySnapshot = await getDocs(queryData);

      const orderList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setOrders(orderList);
    } catch (error) {
      console.error("Error fetching orders:", error);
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
            Orders
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage and complete customer orders.
          </p>
        </div>

        {!loading && (
          <div className="w-fit rounded-lg bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            {orders.length} Pending Orders
          </div>
        )}

      </div>

      {/* Loading */}
      {loading && (
        <div className="flex min-h-60 flex-1 items-center justify-center">
          <p className="text-lg font-semibold text-gray-500">
            Loading orders...
          </p>
        </div>
      )}

      {/* Empty State */}
      {!loading && orders.length === 0 && (
        <div className="flex min-h-60 flex-1 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white">
          <div className="text-center">
            <p className="text-xl font-semibold text-gray-600">
              No Orders Found
            </p>

            <p className="mt-2 text-sm text-gray-400">
              New customer orders will appear here.
            </p>
          </div>
        </div>
      )}

      {/* Orders */}
      {!loading && orders.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {orders.map((item) => (
            <OrderCard
              key={item.id}
              data={item}
            />
          ))}
        </div>
      )}

    </div>
  );
};

export default OrderPage;