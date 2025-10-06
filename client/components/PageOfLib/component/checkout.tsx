/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { z } from "zod";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import { FaShoppingBasket } from "react-icons/fa";
import {
  useCreateAddressMutation,
  useGetAddressQuery,
  useUpdateAddressMutation,
} from "@/redux/features/address/addressApi";
import toast from "react-hot-toast"; // تأكد من استيراد مكتبة التوست
import socketIO from "socket.io-client"; // استيراد مكتبة socket.io
import { useCreateOrderbookMutation, useGetOrderItemsQuery } from "@/redux/features/orderbook/ordersbookApi";


// Initialize the socket connection
const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";
const socket = socketIO(ENDPOINT, { transports: ["websocket"] });

type CartItem = {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  discountPrice?: number;
  quantity: number;
};
type Props = {
  data: any;
  stripePromise: any;
  clientSecret: string;
  setOpen: any;
  setRoute: any;
};

// تعريف مخطط (Schema) باستخدام Zod
const addressSchema = z.object({
  name: z.string().min(3, "Full Name is required"),
  contact: z.number().gte(10, "Contact must be a valid number"),
  area: z.string().min(3, "Street/Village/Area is required"),
  landmark: z.string().min(3, "Landmark must be between 3 and 50 characters"), // السماح به كحقل اختياري
  city: z.string().min(3, "City is required"),
  state: z.string().min(3, "State is required"),
  pincode: z.number().gte(6, { message: "Pincode must be in 6 digits" }),
});

const Checkout = () => {
  const router = useRouter();
  
  const [updateAddress] = useUpdateAddressMutation();
  
  // تعريف المتغيرات state التي لن تتغير في مرحلة الـ render
  const [bookID, setBookID] = useState<string | null>(null);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  const {
    data: orderItems,
    isLoading,
    isError,
  } = useGetOrderItemsQuery({ bookID: bookID });

  const [createBookOrder, { isLoading: isCreatingOrder }] =
  useCreateOrderbookMutation(); 

  
  const handleCreateOrder = async () => {
    if (!bookID || !selectedAddress) {
      toast.error("Book ID or Address is missing.");
      return;
    }
  
    try {
     
      await createBookOrder({ bookID, addressId: selectedAddress }).unwrap();
      
      toast.success("Order created successfully!");
  
      router.push({
        pathname: '/orderpage',
        query: { title: bookID },
      });
    } catch (error: any) {
      console.error("Error creating order:", error.message || error);
      toast.error(
        error?.data?.message || "Failed to create order. Please try again."
      );
    }
  };
  
  const [createAddress, { isLoading: isCreating, error: createError }] =
    useCreateAddressMutation();
    const {
        data: response,
        isLoading: isLoadingAddresses,
        error: addressError, refetch
      } = useGetAddressQuery({});
      
      const addresses = response?.data || [];


      
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const bookID = queryParams.get("bookID");
   
    if (bookID) {
      setBookID(bookID);
    }
  }, []);


  // إذا لم يتم تعيين bookID، نعرض رسالة أو نصاً
  if (!bookID) {
    return <div>No bookID found!</div>;
  }
  


  // دالة التحقق من صحة البيانات باستخدام Zod
  const validateForm = (formData: any) => {
    const parsed = addressSchema.safeParse(formData);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      parsed.error.errors.forEach((err) => {
        if (err.path[0]) errors[err.path[0] as string] = err.message;
      });
      setFormErrors(errors);

      // إضافة معالجة الأخطاء باستخدام Toast
      parsed.error.errors.forEach((issue) => {
        toast.error(`${issue.path[0]}: ${issue.message}`);
      });

      return false;
    }
    setFormErrors({});
    return true;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const address = {
      name: formData.get("name") as string,
      contact: Number(formData.get("contact") as string),
      area: formData.get("area") as string,
      landmark: formData.get("landmark") ?? "",
      city: formData.get("city") as string,
      state: formData.get("state") as string,
      pincode: formData.get("pincode") ? Number(formData.get("pincode")!) : 0,
    };

    if (selectedAddress) {
        try {
          await updateAddress({ ...address, _id: selectedAddress }).unwrap(); // أرسل الـ _id مع البيانات لتحديث العنوان
          toast.success("Address updated successfully!");
        } catch (error) {
          console.error("Error updating address:", error);
          toast.error("Failed to update address. Please try again.");
        }
      } else {
        // إذا لم يكن هناك عنوان مختار، نقوم بإنشاء عنوان جديد
        if (!validateForm(address)) {
          return;
        }
  
        try {
          await createAddress(address).unwrap();
          toast.success("Address saved successfully!");
           
  socket.emit("notification", {
    title: "New Address Added",
    message: `A new address has been added by ${address.name}`,
    userId: "adminUserId", // استبدل بـ ID الخاص بالـ "أدمن"
  });
          refetch();
        } catch (error) {
          console.error("Error creating address:", error);
          toast.error("Failed to save address. Please try again.");
        }
      }
  };
 
 
  // دالة لحساب الإجمالي مع التأكد من وجود الأسعار
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      // التأكد من وجود السعر المخفض أو السعر الأساسي
      const itemPrice = item.discountPrice || item.price || 0; // إذا كانت القيم غير موجودة، سيتم استخدام 0
      return total + itemPrice * item.quantity; // احتساب الإجمالي مع الكمية
    }, 0);
  };
  
  


  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 to-pink-400 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 mt-6">
        <div className="w-full md:w-2/3 bg-white p-6 rounded-lg shadow-lg">
          <h1 className="text-4xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <FaShoppingBasket className="text-purple-700" /> Checkout
          </h1>
          <div className="flex flex-1 gap-4">
            <div className="w-full">
            <div className="mb-6">
  <h2 className="text-xl font-semibold border-b pb-2">
    Saved Address
  </h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
  {isLoadingAddresses ? (
    <p>Loading addresses...</p>
  ) : addressError ? (
    <p className="text-red-500">Error loading addresses</p>
  ) : addresses.length > 0 ? (
    addresses.map((address: any) => (
      <div
        key={address._id}
        className={`p-4 rounded-lg shadow-md transition transform ${
          selectedAddress === address._id
            ? "border-2 border-pink-400 bg-green-100 scale-105"
            : "border border-gray-300 bg-white"
        }`}
      >
        <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
          <span className="material-icons text-purple-600">person</span>
          {address.name}
        </h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p>
            <span className="font-semibold">Contact:</span> {address.contact}
          </p>
          <p>
            <span className="font-semibold">Area:</span> {address.area}
          </p>
          <p>
            <span className="font-semibold">Landmark:</span> {address.landmark || "N/A"}
          </p>
          <p>
            <span className="font-semibold">City:</span> {address.city}
          </p>
          <p>
            <span className="font-semibold">State:</span> {address.state}
          </p>
          <p>
            <span className="font-semibold">Pincode:</span> {address.pincode}
          </p>
        </div>
        <div className="mt-4">
          <input
            type="radio"
            name="savedAddress"
            id={address._id}
            value={address._id}
            checked={selectedAddress === address._id}
            onChange={() =>
              setSelectedAddress(selectedAddress === address._id ? "" : address._id)
            }
            className="focus:ring-purple-500 h-4 w-4 text-purple-600 border-gray-300"
          />
          <label htmlFor={address._id} className="ml-2 text-gray-700 text-sm">
            Select this address
          </label>
        </div>
      </div>
    ))
  ) : (
    <p>No saved addresses found.</p>
  )}
</div>

</div>

            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-4">Delivery Address</h2>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <div className="bg-red-100 p-2 rounded-lg">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      className={`border ${
                        formErrors.name ? "border-red-500" : "border-gray-300"
                      } rounded-md px-4 py-2 w-full focus:ring-purple-500 focus:border-purple-500`}
                    />
                  </div>
                  {formErrors.name && (
                    <p className="text-red-500 text-sm">{formErrors.name}</p>
                  )}
                </div>
                <div className="flex-1">
                  <label
                    htmlFor="contact"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Contact Number
                  </label>
                  <div className="bg-red-100 p-2 rounded-lg">
                    <input
                      type="text"
                      name="contact"
                      id="contact"
                      className={`border ${
                        formErrors.contact
                          ? "border-red-500"
                          : "border-gray-300"
                      } rounded-md px-4 py-2 w-full focus:ring-purple-500 focus:border-purple-500`}
                    />
                  </div>
                  {formErrors.contact && (
                    <p className="text-red-500 text-sm">{formErrors.contact}</p>
                  )}
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label
                    htmlFor="area"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Street/Village/Area
                  </label>
                  <div className="bg-red-100 p-2 rounded-lg">
                    <input
                      type="text"
                      name="area"
                      id="area"
                      className={`border ${
                        formErrors.area ? "border-red-500" : "border-gray-300"
                      } rounded-md px-4 py-2 w-full focus:ring-purple-500 focus:border-purple-500`}
                    />
                  </div>
                  {formErrors.area && (
                    <p className="text-red-500 text-sm">{formErrors.area}</p>
                  )}
                </div>
                <div className="flex-1">
                  <label
                    htmlFor="landmark"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Landmark
                  </label>
                  <div className="bg-red-100 p-2 rounded-lg">
                    <input
                      type="text"
                      name="landmark"
                      id="landmark"
                      className="border border-gray-300 rounded-md px-4 py-2 w-full focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-gray-700"
                  >
                    City
                  </label>
                  <div className="bg-red-100 p-2 rounded-lg">
                    <input
                      type="text"
                      name="city"
                      id="city"
                      className={`border ${
                        formErrors.city ? "border-red-500" : "border-gray-300"
                      } rounded-md px-4 py-2 w-full focus:ring-purple-500 focus:border-purple-500`}
                    />
                  </div>
                  {formErrors.city && (
                    <p className="text-red-500 text-sm">{formErrors.city}</p>
                  )}
                </div>
                <div className="flex-1">
                  <label
                    htmlFor="state"
                    className="block text-sm font-medium text-gray-700"
                  >
                    State
                  </label>
                  <div className="bg-red-100 p-2 rounded-lg">
                    <input
                      type="text"
                      name="state"
                      id="state"
                      className={`border ${
                        formErrors.state ? "border-red-500" : "border-gray-300"
                      } rounded-md px-4 py-2 w-full focus:ring-purple-500 focus:border-purple-500`}
                    />
                  </div>
                  {formErrors.state && (
                    <p className="text-red-500 text-sm">{formErrors.state}</p>
                  )}
                </div>
                <div className="flex-1">
                  <label
                    htmlFor="pincode"
                    className="block text-sm font-medium text-gray-700"
                  >
                    PinCode
                  </label>
                  <div className="bg-red-100 p-2 rounded-lg">
                    <input
                      type="number"
                      name="pincode"
                      id="pincode"
                      className={`border ${
                        formErrors.pincode
                          ? "border-red-500"
                          : "border-gray-300"
                      } rounded-md px-4 py-2 w-full focus:ring-purple-500 focus:border-purple-500`}
                    />
                  </div>
                  {formErrors.pincode && (
                    <p className="text-red-500 text-sm">{formErrors.pincode}</p>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="reset"
                  className="bg-slate-200 text-black px-3 py-2 flex-1"
                  onClick={() => setFormErrors({})}
                >
                  Clear Form
                </button>
                <button
                  type="submit"
                  className="bg-teal-500 text-white px-3 py-2 flex-1"
                  disabled={isCreating}
                >
                  {isCreating ? "Saving..." : "Save Address"}
                </button>
                
              </div>
              {createError && (
                <p className="text-red-500 text-sm mt-2">
                  Failed to save address. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="w-full md:w-1/3 bg-white p-6 rounded-lg shadow-lg">
          <h4 className="text-2xl font-bold text-gray-800 mb-4">
            Order Summary
          </h4>
          {orderItems && orderItems.length > 0 ? (
            orderItems.map((item: any, index: number) => (
              <div key={item._id} className="p-2 border-b">
                {index + 1}. {item.book.title} - ${item.book.price}

                 <p className="text-gray-800">
            Price: ${item.book.discountPrice || item.book.price}
          </p>
          <p className="text-gray-600">Quantity: {item.quantity}</p>
              </div>
              
            ))
          ) : (
            <p>No items in cart</p>
          )}
          <hr />
          <div className="mt-4">
  <h5 className="text-xl font-semibold">Total:</h5>
  {Array.isArray(orderItems) && orderItems.length > 0 ? (
    <p className="text-lg">
      $
      {orderItems.reduce((total: any, item: any) => {
        const price = item.book?.discountPrice || item.book?.price || 0;
        return total + price * item.quantity;
      }, 0).toFixed(2)}
    </p>
  ) : (
    <p>No items in cart</p>
  )}
   <button
   type="button"
              className="mt-8 w-full bg-purple-600 text-white py-3 text-lg font-semibold rounded-lg hover:bg-purple-700 transition"
              disabled={isCreatingOrder}
                  onClick={handleCreateOrder}
            >
               {isCreating ? "Creating..." : "Creating Order"}
            </button>
            
            
</div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
