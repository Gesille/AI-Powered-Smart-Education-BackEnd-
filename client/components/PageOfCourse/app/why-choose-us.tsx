"use client";

import React from "react";
import {
  ChartPieIcon,
  CloudArrowDownIcon,
  CloudIcon,
  Cog6ToothIcon,
  KeyIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";

// مكون Option
interface OptionProps {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}

function Option({ icon: Icon, title, children }: OptionProps) {
  return (
    <div className="flex gap-4 items-start transition-transform transform hover:scale-105">
      <div className="bg-blue-600 p-2 rounded-full shadow-md">
        <Icon className="text-white h-6 w-6" />
      </div>
      <div>
        <h5 className="text-xl font-bold text-blue-900 mb-2">{title}</h5>
        <p className="text-gray-700">{children}</p>
      </div>
    </div>
  );
}

// مكون WhyChooseUs
export function WhyChooseUs() {
  return (
    <section className="w-full bg-gray-50 max-w-6xl mx-auto flex flex-col items-center px-6 py-16">
      <h2 className="text-4xl font-extrabold text-center mb-6 text-blue-800">
        Why Choose Our Course?
      </h2>
      <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl">
        Discover the unique advantages, benefits, and standout features that set our course apart from the rest.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* مكون BackgroundCard */}
        <div className="bg-white p-8 rounded-xl text-center shadow-lg transition-transform transform hover:scale-105 flex flex-col justify-center items-center h-full">
  <h4 className="text-2xl font-bold text-pink-700 mb-4">Expert Instructors</h4>
  <p className="text-gray-700">
    Learn from industry professionals with years of hands-on experience in React development.
  </p>
</div>
        {/* مكونات Option */}
        <div className="space-y-8">
          <Option icon={CloudIcon} title="React Fundamentals">
            Start with the basics. Understand React&apos;s core concepts, component structure, and the virtual DOM.
          </Option>
          <Option icon={ChartPieIcon} title="State and Props">
            Learn how to manage component state and utilize props to pass data between components.
          </Option>
          <Option icon={Cog6ToothIcon} title="Component Lifecycle">
            Dive into the lifecycle of React components and harness its power to control your application&apos;s behavior.
          </Option>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
        {/* مكونات Option */}
        <div className="space-y-8">
          <Option icon={KeyIcon} title="Routing with React Router">
            Create single-page applications (SPAs) with seamless navigation using React Router.
          </Option>
          <Option icon={UsersIcon} title="Handling Forms">
            Master form handling in React and manage user input effectively.
          </Option>
          <Option icon={CloudArrowDownIcon} title="State Management">
            Explore state management options, including local component state and global state using Redux or Context API.
          </Option>
        </div>

        {/* مكون BackgroundCard */}
        <div className="bg-white p-8 rounded-xl shadow-lg transition-transform transform hover:scale-105 flex flex-col justify-center items-center h-full">
          <h4 className="text-2xl font-bold text-pink-700 mb-4">Supportive Community</h4>
          <p className="text-gray-700">
            Connect with fellow learners, share experiences, and get support from instructors and peers.
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;