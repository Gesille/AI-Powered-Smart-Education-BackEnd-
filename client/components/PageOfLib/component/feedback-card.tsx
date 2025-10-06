/* eslint-disable @next/next/no-img-element */
import React from "react";

interface FeedbackCardProps {
  img: string;
  feedback: string;
  client: string;
  title: string;
}

export function FeedbackCard({ img, feedback, client, title }: FeedbackCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 text-left">
      {/* صورة العميل */}
      <div className="flex items-center mb-4">
        <img
          src={img}
          alt={client}
          className="h-16 w-16 rounded-full object-cover border border-gray-200"
        />
        <div className="ml-4">
          <h3 className="text-lg font-semibold text-gray-800">{client}</h3>
          <p className="text-sm text-gray-500">{title}</p>
        </div>
      </div>

      {/* النصوص */}
      <p className="text-gray-600 italic mb-4">{feedback}</p>

      {/* التقييم */}
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-yellow-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.518 4.674a1 1 0 00.95.69h4.91c.969 0 1.371 1.24.588 1.81l-3.973 2.884a1 1 0 00-.364 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118L10 15.347l-3.974 2.884c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.669 10.1c-.783-.57-.38-1.81.588-1.81h4.91a1 1 0 00.95-.69L9.05 2.927z" />
          </svg>
        ))}
      </div>
    </div>
  );
}

export default FeedbackCard;
