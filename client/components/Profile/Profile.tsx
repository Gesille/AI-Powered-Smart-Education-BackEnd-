/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { FC, useEffect, useState } from "react";
import SideBarProfile from "./SideBarProfile";
import { useLogOutQuery } from "@/redux/features/auth/authApi";
import { signOut } from "next-auth/react";
import ProfileInfo from "./ProfileInfo";
import ChangePassword from "./ChangePassword";
import courses from "@/pages/courses";
import CourseCarddb from "../PageOfCourse/component/CourseCarddb";
import { useGetUsersAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import { useGetPurchasedBooksQuery } from "@/redux/features/Book/bookApi";
type Props = {
  user: any;
};

const Profile: FC<Props> = ({ user }) => {
  const [scroll, setScroll] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [logout, setLogout] = useState(false);
  const [courses, setCourses] = useState([]);
  const { data, isLoading } = useGetUsersAllCoursesQuery(undefined, {});
  const [books, setBooks] = useState([]); 
  const { data: booksData, isLoading: isBooksLoading } = useGetPurchasedBooksQuery(undefined, {});

  const {} = useLogOutQuery(undefined, {
    skip: !logout ? true : false,
  });
  const [active, setActive] = useState(1);

  const logOutHandler = async () => {
    setLogout(true);
    await signOut();
  };

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 85) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    });
  }

  useEffect(() => {
    if (data) {
      const filteredCourses = user.courses
        .map((userCourse: any) => data.courses.find((course:any) => course._id === userCourse._id))
        .filter((course: any) => course !== undefined);
      setCourses(filteredCourses);
    }
  }, [data]);
  useEffect(() => {
    if (booksData) {
      console.log("Books Data:", booksData); // تحقق من المحتوى المرسل من الـ Back-End
      setBooks(booksData || []); // افترض أن الكتب تأتي مباشرة كقائمة
    }
  }, [booksData]);
  
  

  return (
    <div className="w-[85%] flex mx-auto">
      <div
        className={`w-[400px] 800px:w-[310px] h-[450px] dark:bg-slate-700 bg-opacity-90 border dark:border-[#ffffff1d] border-[#00000014] rounded-[5px] shadow-xl dark:shadow-sm mt-[80px] mb-[80px] sticky ${scroll ? "top-[120px]" : "top-[30px]"} left-[30px]`}
      >
        <SideBarProfile
          user={user}
          active={active}
          avatar={avatar}
          setActive={setActive}
          logOutHandler={logOutHandler}
        />
      </div>
      {active === 1 && (
        <div className="w-full h-full bg-transparent mt-[80px]">
          <ProfileInfo avatar={avatar} user={user} />
        </div>
      )}

      {active === 2 && (
        <div className="w-full h-full bg-transparent mt-[80px]">
          <ChangePassword />
        </div>
      )}

      {active === 3 && (
        <div className="w-full pl-7 px-2 md:px-10 md:pl-8 mt-[80px]">
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-3 lg:gap-[25px] xl:grid-cols-4 xl:gap-[35px] mb-12 border-0 ">
            {courses &&
              courses.map((item: any, index: number) => (
                <CourseCarddb
                  item={item}
                  key={index}
                 
                  isProfile={true}
                />
              ))}
          </div>
          {courses.length === 0 && (
            <h1 className="text-center text-[18px] font-serif">
              You do not have any purchased courses
            </h1>
          )}
        </div>
      )}
    
    {active === 4 && (
  <div className="w-full pl-7 px-2 md:px-10 md:pl-8 mt-[80px]">
    <h1 className="text-slate-600 font-sans mb-6">
      {books.length > 0 ? "Purchased Books" : "No Books Purchased"}
    </h1>
    <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-3 lg:gap-[25px] xl:grid-cols-4 xl:gap-[35px] mb-12 border-0">
      {books.map((book: any, i: number) => (
        <div
          key={book._id || i}
          className="border p-3 rounded-lg shadow-lg border-slate-400 bg-white"
        >
          {/* صورة الكتاب */}
          <div className="w-full h-[220px] overflow-hidden rounded-md">
            <img
              src={book.coverImage.url}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-2 p-3">
            <a href="#">
              <h2 className="text-lg font-semibold capitalize truncate">
                {book.title.toLocaleLowerCase()}
              </h2>
              <h6 className="text-sm font-light text-blue-800">
                Author: {book.author}
              </h6>
            </a>
            <span className="text-xl font-bold text-gray-900">
              ${book.discountPrice}
            </span>
            <span className="text-sm font-light text-slate-900">
              MRP: <del>${book.price}</del>
            </span>
          </div>
        </div>
      ))}
      {books.length === 0 && (
        <h1 className="text-center text-[18px] font-serif col-span-full">
          You do not have any purchased books
        </h1>
      )}
    </div>
  </div>
)}

    </div>
  );
};
export default Profile;
