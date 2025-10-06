/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/jsx-key */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Loader from "@/pages/Loader/Loader";
import {
  useEditLayoutMutation,
  useGetHeroDataQuery,
} from "@/redux/features/layout/layoutApi";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineDelete } from "react-icons/ai";
import { IoMdAddCircleOutline } from "react-icons/io";

const EditCategories = () => {
  const { data, isLoading, refetch } = useGetHeroDataQuery("Categories", {
    refetchOnMountOrArgChange: true,
  });
  const [editLayout, { isSuccess: layoutSuccess, error }] =
    useEditLayoutMutation();

  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    if (data) {
      setCategories(data.layout.categories);
    }
    if(layoutSuccess){
      refetch();
      toast.success("Categories updated successfully")
  }
  if(error){
      if("data" in error){
          const errorData = error as any;
      toast.error(errorData?.data?.message);
      }
  }
  }, [data,layoutSuccess,error]);

  const handleCategoriesAdd = (id: any, value: string) => {
    setCategories((prevCategory: any) =>
      prevCategory.map((i: any) => (i._id === id ? { ...i, title: value } : i))
    );
  };

  const newCatrgoriesHandler = () => {
    if(categories[categories.length -1].title ===""){
      toast.error("Category cannot be empty")
    }else{
      setCategories((prevCategory: any) => [...prevCategory,{title:""}]);
    }
  }


  const areCategoriesUnchanged = (
    originalCategories: any[],
    newCategories: any[]
  ) => {
    return JSON.stringify(originalCategories) === JSON.stringify(newCategories);
  };

  const isAnyCategoryTitleEmpty = (categories: any[]) => {
    return categories.some((q) => q.title === "");
  };

  const editCatrgoriesHandler = async () => {
    if(!areCategoriesUnchanged(data.layout.categories,categories) && !isAnyCategoryTitleEmpty(categories)){
         await editLayout({
            type:"Categories",
            categories,
         })
    }
  };


  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="mt-[100px] text-center bg-gradient-to-r from-blue-400 via-sky-300 to-pink-300 ">
          <h1 className="text-[25px]  text-black dark:text-black font-[500] font-Poppins text-center py-2">
            All Categories
          </h1>
          {categories &&
            categories.map((item: any, index: number) => {
              return (
                <div className="p-3">
                  <div className="flex items-center w-full justify-center">
                    <input
                      className="w-[unset] text-black dark:text-black bg-transparent border-none border rounded h-[40px] px-2 outline-none mt-[10px] text-[20px] font-serif"
                      value={item.title}
                      onChange={(e) =>
                        handleCategoriesAdd(item._id, e.target.value)
                      }
                      placeholder="Enter category title..."
                    />
                    <AiOutlineDelete
                      className="text-black text-[18px] cursor-pointer"
                      onClick={() => {
                        setCategories((prevCatrgory: any) =>
                          prevCatrgory.filter((i: any) => i._id !== item._id)
                        );
                      }}
                    />
                  </div>
                </div>
              );
            })}
            <br />
            <br />
            <div className="w-full flex justify-center">
              <IoMdAddCircleOutline
              className="text-black text-[25px] cursor-pointer"
              onClick={newCatrgoriesHandler}
              />

            </div>
            <div
        className={`flex items-center justify-center w-[100px] h-[40px] bg-rose-500 text-black font-bold rounded-lg shadow-md transition duration-300 transform hover:scale-105 ${
          areCategoriesUnchanged(data.layout.categories, categories) ||
          isAnyCategoryTitleEmpty(categories)
            ? "cursor-not-allowed opacity-50"
            : "cursor-pointer hover:bg-pink-800"
        }rounded absolute bottom-5 right-10`}
        onClick={
          areCategoriesUnchanged(data.layout.categories , categories) ||
          isAnyCategoryTitleEmpty(categories)
            ? () => null
            : editCatrgoriesHandler
        }
      >
        Save
      </div>
        </div>
      )}
    </>
  );
};

export default EditCategories;
