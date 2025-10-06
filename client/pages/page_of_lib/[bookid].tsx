/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { FaShoppingCart, FaCreditCard } from "react-icons/fa";
import { useGetBookByIdQuery, useGetRelatedBooksQuery } from "@/redux/features/Book/bookApi";
import {
  useCreateOrderItemMutation,
  useGetBookWithOrdersQuery,
  useUpdateOrderItemMutation,
} from "@/redux/features/orderbook/ordersbookApi";
import { Footer } from "@/components/PageOfCourse/component";
import Image from "next/image";
import { loadStripe } from "@stripe/stripe-js";
import { useCreatePaymentIntentMutation, useGetStripePublishablekeyQuery } from "@/redux/features/orders/ordersApi";
import { Elements } from "@stripe/react-stripe-js";

import CheckOutFormStripe from "@/components/PageOfCourse/component/Payment/CheckOutFormStripe";
import { IoCloseOutline } from "react-icons/io5";


const BookDetail = () => {
  const router = useRouter();
  const { bookid } = router.query;
  const [selectedBookID, setSelectedBookID] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [shouldFetchOrders, setShouldFetchOrders] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false); // لإظهار/إخفاء نموذج الدفع
  const [isPaymentSuccessful, setIsPaymentSuccessful] = useState(false);
  // Stripe state variables
  const [stripePromise, setStripePromise] = useState<any>(null);
  const [clientSecret, setClientSecret] = useState("");

  const user = useSelector((state: any) => state.auth.user);
  const userId = user?._id;

  const { data: book, error, isLoading } = useGetBookByIdQuery(bookid as string, {
    skip: !isReady || !bookid,
  });

  const { data: relatedBooks, isLoading: relatedLoading } = useGetRelatedBooksQuery(
    bookid as string,
    {
      skip: !isReady || !bookid,
    }
  );

  const { data: bookWithOrders, isLoading: isOrdersLoading } =
    useGetBookWithOrdersQuery(bookid as string, { skip: !shouldFetchOrders });

  const { data: config } = useGetStripePublishablekeyQuery({});
  const [createPaymentIntent, { data: paymentIntentData }] = useCreatePaymentIntentMutation();

  const [createOrderItem] = useCreateOrderItemMutation();
  const [updateOrderItem] = useUpdateOrderItemMutation();

  useEffect(() => {
    if (router.isReady && bookid) {
      setIsReady(true);
      setSelectedBookID(bookid as string);
    }
  }, [router.isReady, bookid]);

  useEffect(() => {
    if (config) {
      const publishableKey = config?.publishableKey;
      setStripePromise(loadStripe(publishableKey));
    }
    if (book) {
      const amount = Math.round(book.discountPrice * 100);
      createPaymentIntent(amount);
    }
  }, [config, book]);

  useEffect(() => {
    if (paymentIntentData) {
      setClientSecret(paymentIntentData?.client_secret);
    }
  }, [paymentIntentData]);

  useEffect(() => {
    if (bookWithOrders) {
      const itemCount =
        bookWithOrders?.orders?.[0]?.items?.reduce(
          (total: number, item: any) => total + item.quantity,
          0
        ) || 0;
      setCartItemCount(itemCount);
    }
  }, [bookWithOrders]);

  const addToCart = async () => {
    setShouldFetchOrders(true);

    if (!book || !userId) {
      toast.error(
        `Missing information: 
        Book: ${!book ? "Not found" : "Found"}, 
        UserId: ${!userId ? "Not logged in" : "Found"}`
      );
      return;
    }

    try {
      const existingOrderItem =
        bookWithOrders?.orders?.[0]?.items?.find((item: any) => item.bookId === book._id);

      if (existingOrderItem) {
        const payload = {
          quantity: existingOrderItem.quantity + 1,
          userId,
          orderId: bookWithOrders?.orders?.[0]?._id,
          bookId: book._id,
        };

        await updateOrderItem(payload).unwrap();
        toast.success(`${book.title} quantity has been updated in your cart!`);
      } else {
        const payload = {
          bookId: book._id,
          quantity: 1,
          userId,
          orderId: bookWithOrders?.orders?.[0]?._id,
        };

        await createOrderItem(payload).unwrap();
        toast.success(`${book.title} has been added to your cart!`);
      }

      setCartItemCount((prev) => prev + 1);
    } catch (error: any) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add the book to the cart. Please try again later.");
    }
  };

  const buyNow = () => {
    if (!clientSecret) {
      toast.error("Stripe setup is not complete. Please try again later.");
      return;
    }

    setShowCheckoutForm(true); // إظهار نموذج الدفع
    toast.success(`${book.title} is ready for checkout!`);
  };

  const handlePaymentSuccess = () => {
    setIsPaymentSuccessful(true); // ضبط الحالة إلى ناجح
    setShowCheckoutForm(false); // إخفاء نموذج الدفع
    toast.success("Payment successful! You can now read the book.");
  };

  if (isLoading || (isOrdersLoading && shouldFetchOrders)) return <div>Loading...</div>;
  if (error) return <div>Error fetching book details. Please refresh the page.</div>;
  if (!book) return <div>Book not found</div>;

  return (
    <div className="px-[10%] flex flex-col items-start pt-10">
      <div className="w-full flex justify-end items-center mb-5">
        <a href={`/cart?bookID=${book._id}`} className="relative flex items-center text-gray-700">
          <FaShoppingCart size={24} />
          <span className="absolute -top-2 -right-4 text-xs bg-red-400 text-white rounded-full px-2 py-1">
            {cartItemCount}
          </span>
        </a>
      </div>
      <div className="flex border p-4 rounded-lg shadow-lg border-slate-400 w-[1300px]">
        <div className="w-[450px] h-[450px] overflow-hidden rounded-md">
          <Image
            src={book.coverImage.url}
            alt={book.title}
            width={550}
            height={550}
            className="rounded-md"
            priority
          />
        </div>
        <div className="ml-10 flex flex-col gap-3 w-full">
          <h2 className="text-3xl font-semibold capitalize truncate">{book.title}</h2>
          <h6 className="text-lg font-light text-red-800">Author: {book.author}</h6>
          <p className="text-justify">{book.description}</p>
          <span className="text-xl font-bold text-gray-900">${book.discountPrice}</span>
          <span className="text-sm font-light text-slate-900">
            MRP: <del>${book.price}</del>
          </span>
          <div className="flex gap-4 mt-4">
            <button
              onClick={addToCart}
              className="text-white bg-green-700 hover:bg-green-800 px-5 py-2.5 rounded-lg flex items-center gap-2"
            >
              <FaShoppingCart /> Add To Cart
            </button>

            {isPaymentSuccessful ? (
            <a
              href={`/readBook/${book._id}`}
              className="text-white bg-blue-600 hover:bg-blue-800 px-5 py-2.5 rounded-lg flex items-center gap-2"
            >
              Enter to read
            </a>
          ) : (
            <button
              onClick={buyNow}
              className="text-white bg-orange-600 hover:bg-green-800 px-5 py-2.5 rounded-lg flex items-center gap-2"
            >
              <FaCreditCard /> Buy Now
            </button>
          )}
          </div>
        </div>
      </div>

      {/* Checkout Form Section */}
      {showCheckoutForm && stripePromise && clientSecret && (
        <div className="w-full h-screen bg-[#00000036] fixed top-0 left-0 z-50 flex items-center justify-center">
          <div className="w-[500px] min-h-[500px] bg-white rounded-xl shadow p-3">
          <div className="w-full flex justify-end">
                <IoCloseOutline
                  size={40}
                  className="text-black cursor-pointer"
                  onClick={() => setShowCheckoutForm(false)}
                />
              </div>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckOutFormStripe setOpen={setShowCheckoutForm} data={book} user={user} />
            </Elements>
            {/* زر لإغلاق النافذة المنبثقة */}
            
          </div>
        </div>
      )}
            
     

      {/* Related Books Section */}
      <div className="mt-10">
        <h3 className="text-2xl font-semibold mb-5">Related Books</h3>
        {relatedLoading ? (
          <div>Loading related books...</div>
        ) : (
          <div className="grid grid-cols-4 gap-5">
            {relatedBooks?.map((relatedBook: any) => (
              <div key={relatedBook._id} className="border rounded-lg p-3">
                <Image
                  src={relatedBook.coverImage.url}
                  alt={relatedBook.title}
                  width={220}
                  height={220}
                  style={{ objectFit: "cover" }}
                  className="rounded-md"
                />

                <div className="flex flex-col gap-2 p-3">
                  <a href="#">
                    <h2 className="text-lg font-semibold capitalize truncate">
                      {relatedBook.title}
                    </h2>
                  </a>
                  <span className="text-xl font-bold text-gray-900">
                    ${relatedBook.discountPrice}
                  </span>
                  <span className="text-sm font-light text-slate-900">
                    MRP: <del>${relatedBook.price}</del>
                  </span>
                </div>

                <a
                  href={`/page_of_lib/${relatedBook._id}`}
                  className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg 
                  text-sm px-5 py-2 text-center w-full block"
                >
                  Know More
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const Layout = () => {
  return (
    <div>
      <BookDetail />
      <div className="mt-5">
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
