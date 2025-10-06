/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import {
  DocumentTextIcon,
  PlayCircleIcon,
  PencilSquareIcon,
  PhoneArrowDownLeftIcon,
} from "@heroicons/react/24/solid";
import StatsCard from "../component/stats-card";
import { useGetBooksQuery } from "@/redux/features/Book/bookApi";
import { useGetOrdersQuery } from "@/redux/features/orderbook/ordersbookApi";


export function OutImpressiveStats() {
  const { data: booksData, isLoading: booksLoading } = useGetBooksQuery({});
  const { data: ordersData, isLoading: ordersLoading } = useGetOrdersQuery({});
  
  const [stats, setStats] = useState<any[]>([]);

  useEffect(() => {
    if (!booksLoading && !ordersLoading) {
      setStats([
        {
          icon: DocumentTextIcon,
          count: 10,
          title: "Student",
        },
        {
          icon: PlayCircleIcon,
          count: "50+", // إذا كنت ترغب في إضافة عدد المدربين يمكن تحديث هذا لاحقاً
          title: "Instructors",
        },
        {
          icon: PencilSquareIcon,
          count: booksData?.length || "0", // أو يمكن تعديل هذا بناءً على بيانات ديناميكية في حال توفرها
          title: "Books",
        },
        {
          icon: PhoneArrowDownLeftIcon,
          count:20,
          title: "Orders",
        },
      ]);
    }
  }, [booksLoading, ordersLoading, booksData, ordersData]);

  return (
    <section className="px-8 pt-60">
      <div className="container mx-auto text-center lg:text-left">
        {/* عنوان القسم */}
        <div className="grid place-items-center text-center">
          <h2 className="text-4xl font-bold text-blue-gray-900 mb-2">
            Explore Our Impressive Stats
          </h2>
          <p className="mx-auto mb-24 w-full text-gray-500 lg:w-5/12">
            We take pride in our commitment to excellence and our dedication to
            your success.
          </p>
        </div>
        {/* بطاقات الإحصائيات */}
        <div className="grid gap-y-16 gap-x-10 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((props, key) => (
            <StatsCard key={key} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default OutImpressiveStats;
