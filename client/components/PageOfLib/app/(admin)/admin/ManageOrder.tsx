import { useGetOrderItemsQuery } from "@/redux/features/orderbook/ordersbookApi";
import React, { useState } from "react";

interface Order {
  _id: string;
  orderId: string;
  book: {
    title: string;
    discountPrice: number;
  };
  quantity: number;
  createdAt: string;
  order: {
    address: {
      pincode: string;
      area: string;
      city: string;
    };
  };
}

const AdminOrders: React.FC = () => {
  const { data, isLoading, isError } = useGetOrderItemsQuery({});
  const [filterTitle, setFilterTitle] = useState<string>("");
  const [filterPrice, setFilterPrice] = useState<number | "">("");
  const [filterQuantity, setFilterQuantity] = useState<number | "">("");

  if (isLoading) return <p className="text-center text-lg">Loading...</p>;
  if (isError) return <p className="text-center text-red-500">Error loading orders.</p>;

  // تصفية الطلبات بناءً على النص المدخل
  const filteredData = data?.filter((order: Order) => {
    const matchesTitle = order.book.title.toLowerCase().includes(filterTitle.toLowerCase());
    const matchesPrice = filterPrice ? (order.book.discountPrice * order.quantity) <= filterPrice : true;
    const matchesQuantity = filterQuantity ? order.quantity <= filterQuantity : true;

    return matchesTitle && matchesPrice && matchesQuantity;
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">Manage Orders</h1>
      
      <div className="mb-6 flex flex-col space-y-4">
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Filter by book title..."
            value={filterTitle}
            onChange={(e) => setFilterTitle(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            placeholder="Max Price"
            value={filterPrice}
            onChange={(e) => setFilterPrice(e.target.value ? Number(e.target.value) : "")}
            className="px-4 py-2 border border-gray-300 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            placeholder="Max Quantity"
            value={filterQuantity}
            onChange={(e) => setFilterQuantity(e.target.value ? Number(e.target.value) : "")}
            className="px-4 py-2 border border-gray-300 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-200 p-4 text-left">Order ID</th>
              <th className="border border-gray-200 p-4 text-left">Book Title</th>
              <th className="border border-gray-200 p-4 text-left">Quantity</th>
              <th className="border border-gray-200 p-4 text-left">Address</th>
              <th className="border border-gray-200 p-4 text-left">Pincode</th> {/* عمود جديد لعرض pincode */}
              <th className="border border-gray-200 p-4 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredData?.length ? (
              filteredData.map((order: Order) => (
                <tr key={order._id} className="hover:bg-gray-50 transition">
                  <td className="border border-gray-200 p-4">{order.orderId}</td>
                  <td className="border border-gray-200 p-4">{order.book.title}</td>
                  <td className="border border-gray-200 p-4">{order.quantity}</td>
                  <td className="border border-gray-200 p-4">
                    {order.order.address.area}, {order.order.address.city}
                  </td>
                  <td className="border border-gray-200 p-4">
                    {order.order.address.pincode}
                  </td> {/* عرض pincode هنا */}
                  <td className="border border-gray-200 p-4">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="border border-gray-200 p-4 text-center text-gray-500">
                  No orders available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
