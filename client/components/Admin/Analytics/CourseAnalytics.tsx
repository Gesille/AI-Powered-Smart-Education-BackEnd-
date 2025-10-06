/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import Loader from "@/pages/Loader/Loader";
import { useGetCoursesAnalyticesQuery } from "@/redux/features/analytics/analyticsApi";

const CourseAnalytics = () => {
  const { data, isLoading } = useGetCoursesAnalyticesQuery({});
  // const analyticsData = [
  //   { name: "Jun 2024", uv: 3 },
  //   { name: "July 2024", uv: 2 },
  //   { name: "August 2024", uv: 5 },
  //   { name: "Sept 2024", uv: 7 },
  //   { name: "October 2024", uv: 2 },
  //   { name: "Nov 2024", uv: 5 },
  //   { name: "December 2024", uv: 7 },
  // ];

  const analyticsData: any =[];
  data && data.courses.last12Months.forEach((item:any) => {
    analyticsData.push({name:item.month,uv:item.count})
  });
  
  

  const minValue = 0;

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="h-screen">
          <div className="mt-[50px]">
            <h1 className="text-[25px] text-black dark:text-black font-[500] font-Poppins text-start py-2 px-5">
              Courses Analytics
            </h1>
            <p className="text-[16px] font-Poppins text-black px-5">
              Last 12 months analytics data{" "}
            </p>
          </div>
          <div className="w-full h-[90%] flex items-center justify-center">
            <ResponsiveContainer width="90%" height="50%">
              <LineChart data={analyticsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[minValue, "auto"]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="uv" stroke="#3faf82" strokeWidth={2} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
};

export default CourseAnalytics;
