/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Image from "next/image";
import Ratings from "@/utils/Ratings";

type Props = {
  item: any;
};

const ReviewCard = (props: Props) => {
  return (
    <div className="w-full h-max pb-4 bg-gradient-to-r from-[#FF8A00] via-[#FFB199] to-[#FF9A8B] border-2 border-[#FF6F61] rounded-lg p-5 shadow-xl">
      <div className="flex items-center space-x-4">
        <Image
          src={props.item.avatar}
          alt=""
          width={50}
          height={50}
          className="w-[50px] h-[50px] rounded-full object-cover"
        />
        <div className="w-full">
          <h5 className="text-white text-[20px] font-semibold">{props.item.name}</h5>
          <h6 className="text-[#ffffffc7] text-[16px]">{props.item.profession}</h6>
          <Ratings rating={5} />
        </div>
      </div>
      <p className="pt-2 px-2 text-white font-serif">{props.item.comment}</p>
    </div>
  );
};

export default ReviewCard;
