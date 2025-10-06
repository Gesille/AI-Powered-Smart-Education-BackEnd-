/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetBooksQuery } from "@/redux/features/Book/bookApi";
import { useCreateOrderItemMutation } from "@/redux/features/orderbook/ordersbookApi";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";


// تعريف نوع الـ CartItem
type CartItem = {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  discountPrice?: number;
  quantity: number;
  coverImage: string;
};

const CartPage = () => {
  const router = useRouter();
  const { data: books, isLoading, error } = useGetBooksQuery({});
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedBookID, setSelectedBookID] = useState<string | null>(null); // لحفظ ID الكتاب المختار

  const [createOrderItem] = useCreateOrderItemMutation(); // دالة الـ mutation لإنشاء الطلبية

  // تحديث بيانات السلة عند جلب الكتب
  useEffect(() => {
    if (books && books.length > 0) {
      const updatedCartItems = books.map((book: any) => ({
        id: book._id,
        title: book.title,
        author: book.author,
        category: book.category?.catTitle || "Unknown",
        price: book.price,
        discountPrice: book.discountPrice,
        quantity: 1,
        coverImage: book.coverImage?.url || "/images/default.jpg",
      }));
      setCartItems(updatedCartItems);

      // اختيار أول كتاب في السلة كافتراضي
      if (!selectedBookID && updatedCartItems.length > 0) {
        setSelectedBookID(updatedCartItems[0].id);
      }
    }
  }, [books]);

  // إزالة عنصر من السلة
  const removeItem = (id: string) => {
    setCartItems((prevCartItems) => prevCartItems.filter((item) => item.id !== id));
  };

  // تحديث الكمية في السلة
  const updateQuantityInCart = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) return; // منع القيم السالبة
    setCartItems((prevCartItems) => {
      const updatedCartItems = prevCartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
      return updatedCartItems;
    });

    // عند تحديث الكمية، يتم حفظ الطلبية
    const updatedItem = cartItems.find((item) => item.id === id);
    if (updatedItem) {
      createOrderItem({
        bookId: updatedItem.id,
        quantity: updatedItem.quantity,
        userId: "currentUserId", // احرص على تحديد الـ userId بشكل صحيح
        orderId: "currentOrderId", // احرص على تحديد الـ orderId بشكل صحيح
      });
    }
  };

  // الحسابات (المجموع الفرعي، الضريبة، الخصم، الإجمالي)
  const calculateSubtotal = () =>
    cartItems.reduce(
      (total, item) => total + (item.discountPrice || item.price) * item.quantity,
      0
    );

  const calculateTax = (subtotal: number) => subtotal * 0.1; // فرضية ضريبة 10%

  const calculateDiscount = () =>
    cartItems.reduce(
      (total, item) => total + (item.price - (item.discountPrice || item.price)) * item.quantity,
      0
    );

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const tax = calculateTax(subtotal);
    const discount = calculateDiscount();
    return subtotal + tax - discount;
  };

  // دالة التعامل مع Checkout
  const handleCheckout = () => {
    if (!selectedBookID) {
      alert("Please select a book to checkout.");
      return;
    }

    const selectedItem = cartItems.find(item => item.id === selectedBookID);
    if (selectedItem) {
      createOrderItem({
        bookId: selectedItem.id,
        quantity: selectedItem.quantity,
        userId: "currentUserId", // احرص على تحديد الـ userId بشكل صحيح
        orderId: "currentOrderId", // احرص على تحديد الـ orderId بشكل صحيح
      }).then(() => {
        router.push(`/checkout?bookID=${selectedBookID}`);
      });
    }
  };

  if (isLoading) return <p>Loading books...</p>;
  if (error) return <p>Error loading books</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 to-pink-400 py-24 w-full px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        {/* قسم السلة */}
        <div className="w-full md:w-2/3 bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center">
            <span role="img" aria-label="cart">🛒</span> Your Shopping Cart
          </h1>
          {cartItems.length > 0 ? (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-6 p-5 rounded-lg bg-gray-50 hover:shadow-md transition"
                >
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-md border border-gray-200"
                    onError={(e) => (e.currentTarget.src = "/images/default.jpg")}
                  />
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-800">{item.title}</h2>
                    <p className="text-gray-500 text-sm mt-1">{item.author}</p>
                    <p className="text-gray-500 text-sm mt-1">{item.category}</p>
                    <p className="text-gray-800 font-bold mt-2">
                      ${item.discountPrice ? item.discountPrice.toFixed(2) : item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateQuantityInCart(item.id, Math.max(1, item.quantity - 1))
                      }
                      className="px-3 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg font-semibold text-lg"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 border rounded-lg text-lg font-medium bg-white">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantityInCart(item.id, item.quantity + 1)}
                      className="px-3 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg font-semibold text-lg"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-800 font-medium underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-xl text-center">Your cart is empty!</p>
          )}
        </div>
        {/* قسم ملخص الطلب */}
        <div className="w-full md:w-1/3 bg-white p-8 rounded-lg shadow-lg h-[500px]">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Order Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between text-lg text-gray-700">
              <span>Subtotal</span>
              <span>${calculateSubtotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg text-gray-700">
              <span>Tax</span>
              <span className="text-green-600">${calculateTax(calculateSubtotal()).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg text-gray-700">
              <span>Discount</span>
              <span className="text-green-600">${calculateDiscount().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-gray-900 mt-4">
              <span>Total</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
          {/* اختيار كتاب معين */}
          <select
            value={selectedBookID || ""}
            onChange={(e) => setSelectedBookID(e.target.value)}
            className="w-full p-2 border rounded-lg mt-4"
          >
            <option value="" disabled>
              Select a book
            </option>
            {cartItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
          {/* أزرار التنقل */}
          <div>
            <button
              className="mt-8 w-full bg-purple-600 text-white py-3 text-lg font-semibold rounded-lg hover:bg-purple-700 transition"
              onClick={() => router.push("/shop")}
            >
              More Shopping
            </button>
            <button
              className="mt-6 w-full bg-purple-600 text-white py-3 text-lg font-semibold rounded-lg hover:bg-purple-700 transition"
              onClick={handleCheckout} // استخدام دالة الـ handleCheckout
            >
              CheckOut
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
