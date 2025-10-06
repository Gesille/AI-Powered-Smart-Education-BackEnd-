/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
import Loader from "@/pages/Loader/Loader";
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import { useRouter } from "next/router";
import React, { FC, useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";

type Props = {}

const SimpleHero:FC<Props> = (props) => {

    const {data,isLoading} = useGetHeroDataQuery("Banner" ,{});
    const [search,setSearch] = useState("");
    const router = useRouter();

    const handleSearch = () => {
      if(search === '') {
        return
      }else{
        router.push(`/courseslist?title=${search}`);
      }
    }

  return (
   <>
   {
    isLoading ? (
      <Loader />

    ) : (
      <div className="flex flex-col items-center justify-center w-full h-screen p-8 bg-white space-y-8">
      {/* عنوان الواجهة */}
      <div className="flex flex-row items-center justify-center space-x-16">
        {/* جزء الصورة */}
        <div className="relative shadow-lg transform transition duration-500 hover:scale-110">
          <img
            src={data?.layout?.banner?.image?.url} // تأكد من أن المسار صحيح
            alt="Hero Image"
            width={400}
            height={400}
            className="object-cover w-96 h-96 rounded-full" // تكبير الصورة
            style={{
              clipPath: "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
            }}
          />
        </div>

        {/* جزء النصوص */}
        <div className="flex flex-col space-y-6 max-w-lg">
          <h2 className="text-4xl text-orange-700 font-serif">
            {data?.layout?.banner?.title}
          </h2>
          <p className="text-gray-800 font-serif font-semibold text-xl bg-white bg-opacity-70 rounded-lg p-4 border-2 border-gray-300">
            {data?.layout?.banner?.subTitle}
          </p>
        </div>
      </div>
      <br />
      <br />

      {/* مربع البحث */}
      <div className="flex justify-center w-full max-w-lg">
        <input
          type="search"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 text-lg rounded-lg border-2 border-gray-300 shadow-lg"
        />
        <button className="ml-4 p-4 cursor-pointer bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700"
        onClick={handleSearch}
        >
          <AiOutlineSearch size={24} />
        </button>
      </div>

     
    </div>
    )
   }
   </>
  );
};

export default SimpleHero;
