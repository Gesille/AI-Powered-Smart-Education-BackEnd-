import React from "react";

interface StatsCardProps {
  icon: React.ElementType;
  count: string;
  title: string;
}

export function StatsCard({ icon: Icon, count, title }: StatsCardProps) {
  return (
    <div className="flex flex-col items-center bg-transparent shadow-none p-4">
      <Icon className="h-7 w-7 text-gray-900" />
      <h1 className="text-5xl font-bold text-blue-gray-900 mt-4 mb-2">{count}</h1>
      <p className="text-lg font-normal text-blue-gray-500">{title}</p>
    </div>
  );
}

export default StatsCard;
