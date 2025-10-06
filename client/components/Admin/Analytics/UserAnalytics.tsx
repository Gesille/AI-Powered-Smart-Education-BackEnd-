/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { FC } from "react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import Loader from "@/pages/Loader/Loader";
import { useGetUsersAnalyticesQuery } from "@/redux/features/analytics/analyticsApi";

type Props = {
  isDashboard?: boolean;
};
// const analyticsData = [
//   { name: "January 2024", count: 400 },
//   { name: "Fabruary 2024", count: 8200 },
//   { name: "March 2024", count: 4033 },
//   { name: "April 2024", count: 4502 },
//   { name: "May 2024", count: 2042 },
//   { name: "Jun 2024", count: 3454 },
//   { name: "July 2024", count: 356 },
//   { name: "Aug 2024", count: 5667 },
//   { name: "Sept 2024", count: 1320 },
//   { name: "Oct 2024", count: 6526 },
//   { name: "Nov 2024", count: 5400 },
//   { name: "December 2024", count: 485 },
// ];

const UserAnalytics = ({ isDashboard }: Props) => {
  const { data, isLoading } = useGetUsersAnalyticesQuery({});
  const  analyticsData:any = [];
  data && data.users?.last12Months.forEach((item : any) => {
    analyticsData.push({name:item.month,count: item.count});
  })

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div
          className={`${!isDashboard ? "mt-[50px]" : "mt-[50px] bg-[#f2f1f2] shadow-sm pb-5 rounded-sm"}`}
        >
          <div className={`${isDashboard ? "!ml-8 mb-5" : ""}`}>
            <h1
              className={`text-[25px] text-black dark:text-black font-[500] font-Poppins text-start py-2 px-5 ${isDashboard && "text-[20px]"}`}
            >
              Users Analytics
            </h1>
            {!isDashboard && (
              <p className="text-[16px] font-Poppins text-black px-5">
                Last 12 months analytics data{" "}
              </p>
            )}
          </div>
          <div className={`w-full ${isDashboard ? 'h-[30vh]' : 'h-screen'} flex items-center justify-center`}>
            <ResponsiveContainer width={isDashboard ? '100%' : '90%'} height={!isDashboard ? "50%" : "100%"}>
                <AreaChart data={analyticsData}
                margin={{
                    top:20,
                    right:30,
                    left:0,
                    bottom:0
                }}
                >
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Area
                    type="monotone"
                    dataKey="count"
                    stroke="#4d62d9"
                    fill="#4d62d9"
                    >
                    </Area>

                    
                
                </AreaChart>

            </ResponsiveContainer>

          </div>
        </div>
      )}
    </>
  );
};

export default UserAnalytics;
