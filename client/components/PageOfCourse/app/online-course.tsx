"use client";

import React from "react";
import Image from "next/image";
import { AcademicCapIcon, CheckBadgeIcon, InboxIcon } from "@heroicons/react/24/solid";
import FeatureCard from "../component/feature-card";

// بيانات المزايا
const FEATURES = [
  {
    icon: InboxIcon,
    title: "Hands-On Projects",
    description:
      "Apply your knowledge to real-world projects, building a robust portfolio.",
  },
  {
    icon: AcademicCapIcon,
    title: "Career Opportunities",
    description:
      "React developers are in high demand and this course is designed for you!",
  },
  {
    icon: CheckBadgeIcon,
    title: "Flexible Learning",
    description: "Access course materials whenever it suits your schedule.",
  },
];

export function OnlineCourse() {
  return (
    <section className="py-28 px-8">
      <div className="container mx-auto grid grid-cols-1 place-items-center lg:grid-cols-3">
        {/* صورة الدورة */}
        <div className="col-span-1 rounded-xl lg:mb-0 mb-12">
          <Image
            width={768}
            height={500}
            src="/image/online-course.png"
            className="h-full max-h-[500px] w-full object-cover scale-110"
            alt="online course"
          />
        </div>

        {/* المحتوى النصي */}
        <div className="col-span-2 lg:pl-24 bg-slate-200 p-6 rounded-lg">
          <h2 className="text-4xl font-semibold text-blue-700 mb-4">Online Course</h2>
          
          <p className="text-lg text-gray-500 mb-5 max-w-lg lg:px-0">
            In this comprehensive React Course, you&apos;ll delve into the world
            of React, from its fundamentals to advanced techniques. Our expert
            instructors will guide you through every step.
          </p>

          {/* عرض المزايا */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <FeatureCard key={title} icon={Icon} title={title}>
                {description}
              </FeatureCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OnlineCourse;