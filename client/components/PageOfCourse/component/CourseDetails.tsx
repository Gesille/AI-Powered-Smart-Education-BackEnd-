/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import CoursePlayer from "@/utils/CoursePlayer";
import Ratings from "@/utils/Ratings";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { IoCheckmarkDoneOutline, IoCloseOutline } from "react-icons/io5";

import { format } from "timeago.js";
import CourseContentList from "../../Admin/Course/CourseContentList";
import { Elements } from "@stripe/react-stripe-js";
import CheckOutForm from "../component/Payment/CheckOutForm";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import { VscVerifiedFilled } from "react-icons/vsc";
import { useRouter } from "next/router";

type Props = {
  data: any;
  stripePromise: any;
  clientSecret: string;
  setOpen: any;
  setRoute: any;
};

const CourseDetails = ({
  data,
  stripePromise,
  clientSecret,
  setOpen: openAuthModal,
  setRoute,
}: Props) => {
  const { data: userData } = useLoadUserQuery(undefined, {});
  const [user, setUser] = useState<any>();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [discountCode, setDiscountCode] = useState<string>(""); // تتبع إدخال المستخدم لرمز الخصم
  const [finalPrice, setFinalPrice] = useState<number>(data.price); // حساب السعر النهائي بعد الخصم
  const [totalDiscount, setTotalDiscount] = useState<number>(0); // تتبع إجمالي الخصم المطبق
  console.log(stripePromise)
  console.log("Client Secret:", clientSecret);
  useEffect(() => {
    if (userData && userData.user) {
      setUser(userData.user);
    }
  }, [userData]);

  const isPurchased =
    user && user?.courses?.find((item: any) => item._id === data._id);

  const handleOrder = (e: any) => {
    setOpen(true);
 
  };
  const handleDiscountCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDiscountCode(e.target.value);
  };

  const calculateDiscount = () => {
    let calculatedPrice = data.price;
    let discountAmount = 0;

    // تطبيق الخصم بناءً على رمز الخصم المدخل
    if (discountCode === "SUMMER10") {
      const discount = (calculatedPrice * 10) / 100;
      calculatedPrice -= discount;
      discountAmount += discount;
    }

    // خصم إضافي إذا كان المستخدم لديه أكثر من دورتين
    if (user?.courses.length > 2) {
      const quantityDiscount = (calculatedPrice * 5) / 100;
      calculatedPrice -= quantityDiscount;
      discountAmount += quantityDiscount;
    }

    setFinalPrice(calculatedPrice);
    setTotalDiscount(discountAmount);
  };



  return (
    <div>
      <div className="w-[90%] md:w-[90%] m-auto py-5">
        <div className="w-full flex flex-col-reverse md:flex-row">
          <div className="w-full md:w-[65%] md:pr-5">
            <h1 className="text-[25px] font-serif font-[600] text-black">
              {data.name}
            </h1>
            <div className="flex items-center justify-between pt-3">
              <div className="flex items-center">
                <Ratings rating={data.rating} />
                <h5 className="text-black">{data.reviews.length} Reviews</h5>
              </div>
              <h5 className="text-black">{data.purchased} Students</h5>
            </div>
            <br />
            <h1 className="text-[25px] font-serif font-[600] text-black">
              What you will learn from this course?
            </h1>
            <div>
              {data.benefits?.map((item: any, index: number) => (
                <div className="w-full flex md:items-center py-2" key={index}>
                  <div className="w-[15px] mr-1">
                    <IoCheckmarkDoneOutline size={20} className="text-black" />
                  </div>
                  <p className="pl-2 text-black">{item.title}</p>
                </div>
              ))}
              <br />
              <br />
            </div>
            <h1 className="text-[25px] font-serif font-[600] text-black">
              What are the prerequisites for starting this course?
            </h1>
            {data.prerequisities?.map((item: any, index: number) => (
              <div className="w-full flex md:items-center py-2" key={index}>
                <div className="w-[15px] mr-1">
                  <IoCheckmarkDoneOutline size={20} className="text-black" />
                </div>
                <p className="pl-2 text-black">{item.title}</p>
              </div>
            ))}
            <br />
            <br />
            <div>
              <h1 className="text-[25px] font-serif font-[600] text-black">
                Course Overview
              </h1>
              <CourseContentList data={data?.courseData} isDemo={true} />
            </div>
            <br />
            <br />
            {/* Course Description */}
            <div className="w-full">
              <h1 className="text-[25px] font-serif font-[600] text-black">
                Course Details
              </h1>
              <p className="text-[18px] mt-[20px] whitespace-pre-line w-full overflow-hidden text-black">
                {data.description}
              </p>
            </div>
            <br />
            <br />
            <div className="w-full">
              <div className="md:flex items-center">
                <Ratings rating={data?.ratings} />
                <div className="mb-2 md:mb-[unset]" />
                <h5 className="text-[25px] font-serif text-black">
                  {Number.isInteger(data?.ratings)
                    ? data?.ratings.toFixed(1)
                    : data?.ratings.toFixed(2)}{" "}
                  Course Rating ● {data?.reviews.length} Reviews
                </h5>
              </div>
              <br />
              {(data?.reviews && [...data.reviews].reverse()).map(
                (item: any, index: number) => (
                  <div className="w-full pb-4" key={index}>
                    <div className="flex">
                      <div className="w-[50px] h-[50px]">
                        <div className="w-[50px] h-[50px] bg-slate-600 rounded-[50px] flex items-center justify-center cursor-pointer">
                          <h1 className="uppercase text-[18px] text-black">
                            {item.user.name.slice(0, 2)}
                          </h1>
                        </div>
                      </div>
                      <div className="hidden md:block pl-2">
                        <div className="flex items-center">
                          <h5 className="text-[18px] pr-2 text-black">
                            {item.user.name}
                          </h5>
                          <Ratings rating={item.rating} />
                        </div>
                        <p className="text-black">{item.comment}</p>
                        <small className="text-[#000000d1]">
                          {format(item.createdAt)} ●
                        </small>
                      </div>
                      <div className="pl-2 flex md:hidden items-center">
                        <h5 className="text-[18px] pr-2 text-black">
                          {item.user.name}
                        </h5>
                        <Ratings rating={item.rating} />
                      </div>
                    </div>
                    {item.commentReplies.map((i: any, index: number) => (
                      <div className="w-full flex md:ml-16 my-5" key={index}>
                        <div className="w-[50px] h-[50px] ">
                          <div className="w-[50px] h-[50px] bg-slate-600 rounded-[50px] flex items-center justify-center cursor-pointer">
                            <h1 className="uppercase text-[18px]">
                              {i.user.name.slice(0, 2)}
                            </h1>
                          </div>
                        </div>
                        <div className="pl-2">
                          <div className="flex items-center">
                            <h5 className="text-[20px]">{item.user.name}</h5>
                            {item.user.role === "admin" && (
                              <VscVerifiedFilled className="text-[#f8f53b] ml-2 text-[20px]" />
                            )}
                          </div>
                          <p>{i.comment}</p>
                          <small className="text-[#991481] text-sm">
                            {format(i.createdAt)}
                          </small>{" "}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          </div>
          <div className="w-full md:w-[35%] relative">
            <div className="sticky top-[100px] left-0 z-50 w-full  h-[400px]">
              <CoursePlayer videoUrl={data?.demoUrl} title={data?.title} />
              <div className="mt-5">
                <input
                  type="text"
                  value={discountCode}
                  onChange={handleDiscountCodeChange}
                  placeholder="discount Code..."
                  className="w-full p-3 border border-gray-300 rounded-md"
                />
                <button
                  onClick={calculateDiscount}
                  className="w-full mt-3 p-3 bg-[#4caf50] text-white rounded-md"
                >
                  Input discount
                </button>
              </div>
              <div className="pt-3">
                <h2 className="text-[30px] font-[600] text-black">
                  ${finalPrice.toFixed(2)}
                </h2>
                {totalDiscount > 0 && (
                  <p className="text-[16px] text-[#4caf50]">
                    ${totalDiscount.toFixed(2)}%
                  </p>
                )}
              </div>
              <div className="flex items-center">
                {isPurchased ? (
                  <Link
                    className="flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[crimson] min-h-[45px] w-[180px] my-3  text-[16px] font-sans font-semibold"
                    href={`/course-access/${data._id}`}
                  >
                    Enter to Course
                  </Link>
                ) : (
                  <div
                    className="flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[crimson] min-h-[45px] w-[180px] my-3  text-[16px] font-sans font-semibold"
                    onClick={handleOrder}
                  >
                   Buy Now ${finalPrice.toFixed(2)}$
                  </div>
                )}
              </div>
              <br />
              <p className="pb-1 text-black">● Source code included</p>
              <p className="pb-1 text-black">● Full lifetime access</p>
              <p className="pb-1 text-black">● Certificate of completion</p>
              <p className="pb-3 md:pb-1 text-black">● Premium Support</p>
            </div>
          </div>
        </div>
      </div>
      <>
        {open && (
          <div className="w-full h-screen bg-[#00000036] fixed top-0 left-0 z-50 flex items-center justify-center">
            <div className="w-[500px] min-h-[500px] bg-white rounded-xl shadow p-3">
              <div className="w-full flex justify-end">
                <IoCloseOutline
                  size={40}
                  className="text-black cursor-pointer"
                  onClick={() => setOpen(false)}
                />
              </div>
              <div className="w-full">
                {stripePromise && clientSecret && (
                  <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <CheckOutForm setOpen={setOpen} data={data} user={user}/>
                  </Elements>
                )}
              </div>
            </div>
          </div>
        )}
      </>
    </div>
  );
};

export default CourseDetails; 
