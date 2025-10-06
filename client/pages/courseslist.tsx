/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
"use client";
import { useGetUsersAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Loader from "./Loader/Loader";
import Header from "@/components/Header";

import CourseCarddb from "@/components/PageOfCourse/component/CourseCarddb";
import { Footer } from "@/components/PageOfCourse/component";

type Props = {};

const Page = (props: Props) => {

  const customMenus = [
    { name: "Courses", href: "/courseslist" },
    { name: "About Us", href: "/about" },
    { name: "Policy", href: "/policy" },
    { name: "FAQ", href: "/faqcourse" },
  ];
  const searchParams = useSearchParams();
  const search = searchParams?.get("title");
  const { data, isLoading } = useGetUsersAllCoursesQuery(undefined, {});
  const { data: categoriesData } = useGetHeroDataQuery("Categories", {});

  const [route, setRoute] = useState("Login");
  const [open, setOpen] = useState(false);
  const [courses, setCourses] = useState([]);
  const [category, setCategory] = useState("All");
  const [error] = useState("");

  useEffect(() => {
    if (category === "All") {
      setCourses(data?.courses);
    }
    if (category !== "All") {
      setCourses(
        data?.courses.filter((item: any) => item.categories === category)
      );
    }
    if (search) {
      setCourses(
        data?.courses.filter((item: any) =>
          item.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [data, category, search]);

  const categories = categoriesData?.layout?.categories || [];
  console.log(categoriesData);

  return (
    <div>
      {isLoading ? (
        <Loader />
      ) : (
        <>
           <Header
        open={open}
        setOpen={setOpen}
        setRoute={setRoute}
        route={route}
        activeItem={1}
        menus={customMenus}
      />
          <div className="w-full flex items-center justify-center flex-wrap pt-20  ">
            <div
              className={`h-[35px] ${category === "All" ? "bg-[crimson]" : "bg-[#9090eb]"} m-3 px-3 rounded-[30px] flex items-center justify-center font-serif cursor-pointer`}
              onClick={() => setCategory("All")}
            >
              All
            </div>
            {categories &&
              categories.map((item: any, index: number) => (
                <div key={index}>
                  <div
                    className={`h-[35px] ${
                      category === item.title ? "bg-[#f67e2e]" : "bg-[#9090eb]"
                    } m-3 px-3 rounded-[30px] flex items-center justify-center font-serif cursor-pointer`}
                    onClick={() => setCategory(item.title)}
                  >
                    {item.title}
                  </div>
                </div>
              ))}
          </div>
          {
            courses && courses.length === 0 && (
              <p className="text-[16px] font-Poppins text-black justify-center min-h-[50vh] flex items-center">
                {search ? "No courses found!" : "No courses found in this Catrgories, Please try another one!"}
              </p>
            )
          }
          <br />
          <br />
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-3 lg:gap-[25px] 1500px:grid-cols-4 1500px:gap-[35px] mb-12 border-0">
              {courses && 
              courses.map((item:any,index:number) => (
                <CourseCarddb  key={index} item={item}
               />
              ))}
          </div>
        </>
      )}

      <Footer />
    </div>
  );
};

export default Page;
