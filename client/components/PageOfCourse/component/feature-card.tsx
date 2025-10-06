import React from "react";

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}

export function FeatureCard({ icon: Icon, title, children }: FeatureCardProps) {
  return (
    <div className="bg-transparent shadow-none rounded-lg">
      <div className="p-4">
        <div className="mb-3 flex justify-center items-center rounded-lg text-left text-blue-700">
          <Icon className="h-6 w-6 text-blue-500" />
        </div>
        <h5 className="text-xl font-semibold text-blue-700 mb-2">{title}</h5>
        <p className="text-gray-500 font-normal">{children}</p>
      </div>
    </div>
  );
}

export default FeatureCard;
