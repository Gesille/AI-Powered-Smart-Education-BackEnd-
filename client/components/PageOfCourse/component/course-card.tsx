"use client";

import Image from "next/image";

interface CourseCardProps {
  img: string;
  title: string;
  desc: string;
  buttonLabel: string;
}



export function CourseCard({ img, title, desc, buttonLabel }: CourseCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <div className="relative h-48">
        <Image
          width={768}
          height={768}
          src={img}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-6">
        <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors">
          <h5 className="text-xl font-semibold text-gray-900 mb-2">{title}</h5>
        </a>
        <p className="text-gray-500 mb-6 font-normal">{desc}</p>
        <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors">
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}

export default CourseCard;
