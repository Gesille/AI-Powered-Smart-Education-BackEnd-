/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { FC, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useGetUsersAllCoursesQuery, useGetAllCommentsQuery } from "@/redux/features/courses/coursesApi";
import { useGetUserBooksQuery } from "@/redux/features/Book/bookApi"; 
import { Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import { useGetMonthlyBooksDataQuery } from "@/redux/features/Book/bookApi";

import { Avatar, Divider } from "@mui/material";
import QuizzesArea from "@/components/PageOfQuize/components/quizedashboard/QuizzesArea";

// تسجيل العناصر اللازمة
Chart.register(ArcElement, Tooltip, Legend);

// تعريف نوع البيانات للمخطط الدائري
interface SalesData {
  labels: string[];
  data: number[];
}

// مكون عرض المخطط الدائري
const PieChart: FC<{ data: SalesData }> = ({ data }) => {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        data: data.data,
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
        ],
      },
    ],
  };

  return <Pie data={chartData} width={100} height={100} options={{ maintainAspectRatio: false }} />;
};

// مكون لوحة المعلم
const TeacherDashboard: FC = () => {
  const { user } = useSelector((state: any) => state.auth);
  const { data: coursesData, isLoading: coursesLoading, error: coursesError } = useGetUsersAllCoursesQuery({});
  const { data: commentsData, isLoading: commentsLoading, error: commentsError } = useGetAllCommentsQuery({});
  const { data: userBooksData, isLoading: userBooksLoading, error: userBooksError } = useGetUserBooksQuery(user?._id); 
  const { data: booksData, isLoading: booksLoading, error: booksError } = useGetMonthlyBooksDataQuery({});
  const [allCourses, setAllCourses] = useState<any[]>([]);

  useEffect(() => {
    if (!coursesLoading && coursesData) {
      setAllCourses(coursesData.courses);
    }
  }, [coursesLoading, coursesData]);

  const chartData = {
    labels: booksData?.books.last12Months.map((month: any) => month.month) || [],
    data: booksData?.books.last12Months.map((item: any) => item.count) || [],
  };

  if (coursesLoading || commentsLoading || booksLoading || userBooksLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loader"></div>
      </div>
    );
  }

  if (coursesError || commentsError || booksError || userBooksError) {
    return (
      <p className="text-red-500 text-center">Error fetching data. Please try again later.</p>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-r from-indigo-100 to-purple-200">
      <div className="mb-8 p-5 bg-white shadow-lg rounded-lg">
        <h4 className="text-gray-800 font-bold">Welcome, {user?.name}</h4>
        <p className="text-gray-600">You have created {allCourses.length} course(s).</p>
      </div>

      {/* عرض جميع الدورات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {allCourses.length > 0 ? (
          allCourses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))
        ) : (
          <p className="text-gray-600 text-center col-span-full">No courses found.</p>
        )}
      </div>

      {/* قسم التعليقات والتقييمات */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="p-5 bg-white shadow-lg rounded-lg">
          <h5 className="text-gray-800 font-bold mb-4">All Comments</h5>
          {commentsData?.comments.length > 0 ? (
            commentsData.comments.map((comment: any) => (
              <CommentCard key={comment.reviewId} comment={comment} />
            ))
          ) : (
            <p className="text-gray-500 text-center">No comments available.</p>
          )}
        </div>

        <div className="p-5 bg-white shadow-lg rounded-lg">
          <h5 className="text-gray-800 font-bold mb-4">Reviews</h5>
          {commentsData?.comments.length > 0 ? (
            commentsData.comments.map((comment: any) => (
              <ReviewCard key={comment.reviewId} comment={comment} />
            ))
          ) : (
            <p className="text-gray-500 text-center">No reviews available.</p>
          )}
        </div>
      </div>

      {/* عرض المخطط الدائري لبيانات الكتب الشهرية */}
      <div className="mb-8 p-5 bg-white shadow-lg rounded-lg">
        <h5 className="text-gray-800 font-bold mb-4">Monthly Books Overview</h5>
        {booksData && (
          <div className="relative" style={{ height: '300px' }}>
            <PieChart data={{ labels: chartData.labels, data: chartData.data }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="bg-white p-2 rounded-lg text-gray-800 font-bold">My Books</p>
            </div>
          </div>
        )}
      </div>

      {/* عرض الكتب الخاصة بالمستخدم */}
      <div className="mb-8">
        <h5 className="text-gray-800 font-bold mb-4">Your Books</h5>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {userBooksData?.length > 0 ? (
            userBooksData.map((book: any) => (
              <BookCard key={book._id} book={book} />
            ))
          ) : (
            <p className="text-gray-600 text-center col-span-full">No books found for this user.</p>
          )}
        </div>
      </div>
      
      <QuizzesArea />
    </div>
  );
};

// مكون عرض الدورة
const CourseCard = ({ course }: any) => (
  <div className="transition-transform transform hover:shadow-2xl hover:bg-indigo-50 bg-white rounded-lg p-4">
    <h6 className="text-gray-800 font-semibold">{course.name}</h6>
    <Divider className="my-2" />
    <p className="text-gray-600">{course.description}</p>
    <p className="text-pink-600 font-medium">Price: ${course.price}</p>
  </div>
);

// مكون عرض الكتاب
const BookCard = ({ book }: any) => (
  <div className="transition-transform transform hover:shadow-2xl hover:bg-indigo-50 bg-white rounded-lg p-4">
    <h6 className="text-gray-800 font-semibold">{book.title}</h6>
    <Divider className="my-2" />
    
    <p className="text-pink-600 font-medium">Price: ${book.price}</p>
    {book.coverImage && (
      <img src={book.coverImage.url} alt={book.title} className="mt-2 rounded" style={{ maxHeight: '150px', objectFit: 'cover' }} />
    )}
  </div>
);

// مكون عرض التعليق
const CommentCard = ({ comment }: any) => (
  <div className="flex gap-3 my-3 p-4 bg-gray-50 rounded-lg shadow-md transition duration-300 hover:bg-gray-100">
    <Avatar>{comment.user?.name?.[0]}</Avatar>
    <div>
      <p className="text-gray-800 font-semibold">{comment.user?.name}</p>
      <p className="text-gray-600">{comment.comment}</p>
      <p className="text-orange-600">Rating: {comment.rating}</p>
    </div>
  </div>
);

// مكون عرض التقييم
const ReviewCard = ({ comment }: any) => (
  <div className="flex gap-3 my-3 p-4 bg-gray-50 rounded-lg shadow-md transition duration-300 hover:bg-gray-100">
    <Avatar>{comment.user?.name?.[0]}</Avatar>
    <div>
      <p className="text-gray-800 font-semibold">{comment.user?.name}</p>
      <p className="text-gray-600">{comment.review}</p>
      <p className="text-orange-600">Rating: {comment.rating}</p>
    </div>
  </div>
);

export default TeacherDashboard;