/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @typescript-eslint/no-explicit-any */

import Link from "next/link";
import React, { FC } from "react";
import Image from "next/image";
import Ratings from "@/utils/Ratings";
import { AiOutlineUnorderedList } from "react-icons/ai";

type Props = {
  item: any;
  isProfile?: boolean;
};

const CourseCarddb: FC<Props> = ({ item, isProfile }) => {
  return (
    <Link
      href={!isProfile ? `/course/${item._id}` : `course-access/${item._id}`}
    >
      <div className="w-full min-h-[35vh] bg-opacity-20 bg-slate-500 backdrop-blur border border-[#df1b1b1d] shadow-[bg-slate-700] rounded-lg p-3 shadow-sm ">
        <Image
          src={item.thumbnail}
          width={500}
          height={300}
          objectFit="contain"
          className="rounded-lg"
          alt=""
        />
        <br />
        <h1 className="font-serif text-[16px] text-black ">{item.name}</h1>
        <div className="w-full flex items-center justify-between pt-2">
          <Ratings rating={item.ratings} />
          <h5 className={`text-pink-700 ${isProfile && "hidden 800px:inline"}`}>
            {item.purchased} Students
          </h5> 
        </div>
        <div className="w-full flex items-center justify-between pt-3">
            <div className="flex">
                <h3 className="text-black">
                    {item.price === 0 ? "Free" : item.price + "$"}

                </h3>

                
                <h5 className="pl-3 text-[14px] mt-[-5px] line-through opacity-80 text-black ">
                    {item.estimatedPrice}$ 

                </h5>

            </div>
            <div className="flex items-center pb-3">
                <AiOutlineUnorderedList size={20} fill="#000" />
                <h5 className="pl-2 text-lime-600">
                    {item.courseData?.length} Lectures

                </h5>

            </div>

        </div>
      </div>
    </Link>
  );
};

export default CourseCarddb;
