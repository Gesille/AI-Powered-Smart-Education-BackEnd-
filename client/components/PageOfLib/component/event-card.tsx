/* eslint-disable @next/next/no-img-element */
import React from "react";

interface EventCardProps {
  img: string;
  title: string;
  desc: string;
  buttonLabel: string;
}

export function EventCard({ img, title, desc, buttonLabel }: EventCardProps) {
  return (
    <div className="border rounded-lg shadow-lg overflow-hidden">
      {/* الصورة */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
      {/* النصوص والمعلومات */}
      <div className="p-4">
        <a
          href="#"
          className="block text-lg font-semibold text-gray-800 hover:text-gray-600 transition"
        >
          {title}
        </a>
        <p className="text-gray-600 mt-2 text-sm">
          {desc}
        </p>
        <button className="mt-4 px-4 py-2 bg-gray-700 text-white text-sm rounded hover:bg-gray-600 transition">
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}

export default EventCard;
