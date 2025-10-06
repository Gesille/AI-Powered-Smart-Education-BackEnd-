/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import Header from "@/components/Header";
import CourseDetails from "./CourseDetails";
import Loader from "@/pages/Loader/Loader";
import { useGetCourseDetailsQuery } from "@/redux/features/courses/coursesApi";
import React, { useEffect, useState } from "react";

import {
  useCreatePaymentIntentMutation,
  useGetStripePublishablekeyQuery,
} from "@/redux/features/orders/ordersApi";
import { loadStripe } from "@stripe/stripe-js";
type Props = {
  id: string;
};
const CourseDetailsPage = ({ id }: Props) => {

  const customMenus = [
    { name: "Courses", href: "/courselist" },
    { name: "About Us", href: "/about" },
    { name: "FAQ", href: "/faqcourse" },

  ];
  console.log(id);
  const [route, setRoute] = useState("Login");
  const [open, setOpen] = useState(false);
  const { data, isLoading } = useGetCourseDetailsQuery(id);
  const { data: config } = useGetStripePublishablekeyQuery({});
  const [createPaymentIntent, { data: paymentIntentData }] =
    useCreatePaymentIntentMutation();
  const [stripePromise, setStripePromise] = useState<any>(null);
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    if (config) {
      const publishablekey = config?.publishableKey;
      setStripePromise(loadStripe(publishablekey));
    }
    if (data) {
      const amount = Math.round(data.course.price * 100);
      createPaymentIntent(amount);
    }
  }, [config, data]);

  useEffect(() => {
    if (paymentIntentData) {
      setClientSecret(paymentIntentData?.client_secret);
    }
  }, [paymentIntentData]);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <Header
            route={route}
            setRoute={setRoute}
            open={open}
            setOpen={setOpen}
            activeItem={1}
            menus={customMenus}
          />

          <div className="pt-10">
            {stripePromise && (
              <CourseDetails
                data={data.course}
                stripePromise={stripePromise}
                clientSecret={clientSecret}
                 setRoute={setRoute}
                setOpen={setOpen}
              />
            )}
          </div>
          
        </div>
      )}
    </>
  );
};

export default CourseDetailsPage;
