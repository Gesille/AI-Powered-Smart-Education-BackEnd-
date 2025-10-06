/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useGetOrdersQuery } from "@/redux/features/orderbook/ordersbookApi";

type OrderItem = {
  _id: string;
  id: string;
  userName: string;
  userEmail: string;
  address: {
    name: string;
    contact: string;
    city: string;
  };
  dateOfOrder: string;
};

const OrderPage = () => {
  const { data: orders, isLoading: ordersLoading, error: ordersError } = useGetOrdersQuery({});
  const [ordersData, setOrders] = useState<OrderItem[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null);

  // إعداد الطلبات
  useEffect(() => {
    if (orders && Array.isArray(orders.orders)) {
      const ordersData = orders.orders.map((order: any) => ({
        _id: order._id,
        id: order.id,
        userName: order.userName,
        userEmail: order.userEmail,
        address: order.address,
        dateOfOrder: order.dateOfOrder,
      }));
      setOrders(ordersData);
      setSelectedOrder(ordersData[0] || null); // اختيار أول طلب بشكل افتراضي
    }
  }, [orders]);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-lg p-8 flex space-x-8">
        {/* قائمة الطلبات */}
        <div className="w-1/3 bg-gray-50 p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Select an Order</h3>
          <div className="space-y-4">
            {ordersData.map((order) => (
              <button
                key={order._id}
                className={`w-full text-left p-4 rounded-lg border transition hover:shadow-lg ${
                  selectedOrder?._id === order._id
                    ? "bg-purple-100 border-purple-400"
                    : "bg-white border-gray-300"
                }`}
                onClick={() => setSelectedOrder(order)}
              >
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {order.userName} ({order.userEmail})
                  </h4>
                  <p className="text-sm text-gray-600">
                    Order Date: {new Date(order.dateOfOrder).toLocaleDateString()}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* تفاصيل الطلب */}
        <div className="w-2/3">
          {ordersLoading ? (
            <p className="text-center text-gray-600">Loading orders...</p>
          ) : ordersError ? (
            <p className="text-center text-red-500">Failed to load orders. Please try again later.</p>
          ) : ordersData.length > 0 && selectedOrder ? (
            <div className="border border-gray-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Order Details</h2>
              <div className="space-y-2">
                <p>
                  <span className="font-semibold text-gray-600">Order ID:</span>{" "}
                  {selectedOrder._id}
                </p>
                <p>
                  <span className="font-semibold text-gray-600">Date:</span>{" "}
                  {new Date(selectedOrder.dateOfOrder).toLocaleDateString()}
                </p>
                <div className="mt-4">
                  <h3 className="font-semibold text-gray-800 mb-2">User Information</h3>
                  <p>Name: {selectedOrder.userName}</p>
                  <p>Email: {selectedOrder.userEmail}</p>
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Shipping Address</h3>
                  <p>Name: {selectedOrder.address.name}</p>
                  <p>Contact: {selectedOrder.address.contact}</p>
                  <p>City: {selectedOrder.address.city}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-center text-gray-600 text-lg">Please select an order to view details.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
