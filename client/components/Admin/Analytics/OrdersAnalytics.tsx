/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import { useGetOrdersAnalyticesQuery } from "@/redux/features/analytics/analyticsApi";
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Loader from "@/pages/Loader/Loader";
import { FaChartBar } from "react-icons/fa";

type Props = {
  isDashboard?: boolean;
};

export default function OrdersAnalytics({ isDashboard }: Props) {
  const { data, isLoading } = useGetOrdersAnalyticesQuery({});
  
  const [timeFrame] = useState("last12Months"); // استخدام فترة ثابتة

  useEffect(() => {}, []);

  const analyticsData: any = [];

  if (data && data.orders && data.orders[timeFrame]) {
    data.orders[timeFrame].forEach((item: any) => {
      analyticsData.push({ name: item.name, value: item.count });
    });
  } else {
    console.error("Data format is incorrect or missing:", data);
  }

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className={`transition-all duration-500 ${isDashboard ? "h-[30vh]" : "h-screen"} p-5`}>
          <div className={`mt-${isDashboard ? "0" : "50"} pl-[40px] mb-2`}>
            <h1 className={`flex items-center text-[25px] text-black dark:text-black font-[500] font-Poppins text-start py-2 ${isDashboard && "text-[20px]"}`}>
              <FaChartBar className="mr-2" />
              Orders Analytics
            </h1>
            {!isDashboard && (
              <p className="text-[16px] font-Poppins text-black">
                Last 12 months analytics data
              </p>
            )}
          </div>

          <p className="text-[14px] text-black px-5 mb-4">
            هذا الرسم البياني يعرض عدد الطلبات خلال الفترة المحددة.
          </p>

          <div className={`w-full ${!isDashboard ? "h-[90%]" : "h-full"} flex items-center justify-center`}>
            <ResponsiveContainer width={isDashboard ? "100%" : "90%"} height={isDashboard ? "100%" : "50%"}>
              <BarChart
                data={analyticsData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#000" />
                <YAxis stroke="#000" />
                <Tooltip />
                <Bar dataKey="value" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>

         
        </div>
      )}
    </>
  );
}
