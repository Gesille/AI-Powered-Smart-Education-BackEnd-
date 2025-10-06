/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useLoadUserQuery } from '@/redux/features/api/apiSlice';
import { useCreateOrderbookMutation } from '@/redux/features/orderbook/ordersbookApi';

import { LinkAuthenticationElement, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useRouter } from 'next/router'; // استيراد useRouter

import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import socketIO from 'socket.io-client';

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || ""; 
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });

type Props = {
    setOpen: any;
    data: any;
    user:any;
    
};

const CheckOutForm = ({ setOpen, data,user }: Props) => {
    const stripe = useStripe();
    const elements = useElements();
    const router = useRouter(); // إنشاء instance من useRouter

    const [message, setMessage] = useState<string>('');
    const [createOrder, { data: orderData, error }] = useCreateOrderbookMutation();
    const [loadUser, setLoadUser] = useState(false);
    const { refetch } = useLoadUserQuery(undefined, { skip: !orderData });

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: any) => {
      e.preventDefault();
  
      if (!stripe || !elements) {
          return;
      }
  
      setIsLoading(true);
  
      // تأكيد الدفع
      const { error, paymentIntent } = await stripe.confirmPayment({
          elements,
          redirect: 'if_required',
      });
  
      if (error) {
    
          setMessage(error.message || "An unknown error occurred");
          setIsLoading(false);
      } else if (paymentIntent) {
          // التعامل مع حالات الدفع بناءً على حالة الـ paymentIntent
          if (paymentIntent.status === 'requires_confirmation') {
              // أكمل الدفع
              setIsLoading(false);
              createOrder({ bookId: data._id, payment_info: paymentIntent });
          } else if (paymentIntent.status === 'succeeded') {
              // الدفع تم بنجاح
              setIsLoading(false);
              createOrder({ bookId: data._id, payment_info: paymentIntent });
          } else {
              setMessage(`Unexpected PaymentIntent status: ${paymentIntent.status}. Please try again.`);
              setIsLoading(false);
          }
      } else {
          setMessage("Unexpected error occurred. Please try again.");
          setIsLoading(false);
      }
  };
  
  

    useEffect(() => {
        if (orderData) {
            refetch();
           
            socketId.emit("notification",{
                title:"New Order",
                message: `You have a new order from ${data.name}`,
                userId: user._id,

            })
            router.push(`/readBook/${data._id}`); 
        }
        
        if (error) {
            if ('data' in error) {
                const errorMessage = error as any;
                toast.error(errorMessage.data.message);
            }
        }
    }, [orderData, error, router, data._id]); // إضافة data._id إلى التبعيات

    return (
        <form id="payment-form" onSubmit={handleSubmit}>
            <LinkAuthenticationElement id="link-authentication-element" />
            <PaymentElement id="payment-element" />
            <button disabled={isLoading || !stripe || !elements} id="submit">
                <span
                    id="button-text"
                    className="flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#2190ff] min-h-[45px] w-full text-[16px] font-sans font-semibold mt-2 h-[35px]"
                >
                    {isLoading ? 'Paying...' : 'Pay Now'}
                </span>
            </button>
            {message && <div id="payment-message" className="text-[red] font-serif">{message}</div>}
        </form>
    );
};

export default CheckOutForm;
