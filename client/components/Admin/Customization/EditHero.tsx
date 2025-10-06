/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useEditLayoutMutation,
  useGetHeroDataQuery,
} from "@/redux/features/layout/layoutApi";
import React, { useState, FC, useEffect } from "react";
import toast from "react-hot-toast";
import { AiOutlineCamera } from "react-icons/ai";

type Props = {};

const EditHero: FC<Props> = (props: Props) => {
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const { data, refetch } = useGetHeroDataQuery("Banner", { refetchOnMountOrArgChange: true });
  const [editLayout, { isLoading, isSuccess, error }] = useEditLayoutMutation();

  useEffect(() => {
    if (data) {
      setTitle(data?.layout?.banner.title);
      setSubTitle(data?.layout?.banner.subTitle);
      setImage(data?.layout?.banner?.image?.url);
    }
    if (isSuccess) {
      refetch();
      toast.success("Hero update Successfully");
    }
    if (error) {
      if ("data" in error) {
        const errorData = error as any;
        toast.error(errorData?.data?.message);
      }
    }
  }, [data, isSuccess, error]);

  const handleUpdate = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        if (reader.readyState === 2) {
          setImage(e.target.result as string);
        }
      };

      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    await editLayout({
      type: "Banner",
      image,
      title,
      subTitle,
    });
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 space-y-8">
      <h1 className="text-4xl font-bold text-white">Edit Hero Section</h1>
      <p className="text-lg text-white max-w-prose text-center">
        Customize the hero section by editing the title, subtitle, and image. Click Save to apply changes.
      </p>
      <div className="flex flex-row items-center justify-between space-x-16">
        <div className="relative flex items-center justify-center shadow-lg transform transition duration-500 hover:scale-105">
          <img
            src={image}
            alt=""
            className="object-cover w-[500px] h-[500px] rounded-full"
            style={{
              clipPath:
                "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
            }}
          />
          <input
            type="file"
            id="banner"
            accept="image/*"
            onChange={handleUpdate}
            className="hidden"
          />
          <label htmlFor="banner" className="absolute bottom-0 right-0 mb-4 mr-4">
            <AiOutlineCamera className="text-black text-[24px] cursor-pointer hover:text-white transition-all duration-300" />
          </label>
        </div>

        <div className="flex flex-col items-start text-left space-y-4">
          <textarea
            className="text-orange-700 resize-none text-[30px] px-3 1000px:text-[60px] font-serif shadow-md bg-white bg-opacity-50 rounded-lg border-2 border-orange-300"
            placeholder="Improve Your Online Learning Experience Better Instantly"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            rows={4}
          />
          <textarea
            value={subTitle}
            onChange={(e) => setSubTitle(e.target.value)}
            placeholder="We have 40k+ Online courses & 500k+ Online registered student. Find your desired Courses from them."
            className="text-gray-800 font-serif font-[600] px-3 text-[18px] bg-transparent shadow-md bg-white bg-opacity-50 rounded-lg border-2 border-gray-300"
            rows={6}
          />
          <div
            className={`flex justify-center items-center py-3 px-6 mt-4 rounded-full transition-all duration-300 transform hover:scale-110 ${
              data?.layout?.banner?.title !== title ||
              data?.layout?.banner?.subTitle !== subTitle ||
              data?.layout?.banner?.image?.url !== image
                ? "bg-green-500 text-white hover:bg-green-600 animate-bounce"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            onClick={
              data?.layout?.banner?.title !== title ||
              data?.layout?.banner?.subTitle !== subTitle ||
              data?.layout?.banner?.image?.url !== image
                ? handleEdit
                : () => null
            }
          >
            Save
          </div>
        </div>
      </div>
      <div className="flex space-x-4 mt-8">
        <button className="py-2 px-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
          Learn More
        </button>
        <button className="py-2 px-4 bg-gray-200 text-gray-800 rounded-lg shadow-md hover:bg-gray-300 transition duration-300">
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default EditHero;