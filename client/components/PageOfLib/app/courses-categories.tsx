"use client";

import React from "react";
import { 
  GlobeEuropeAfricaIcon, 
  MicrophoneIcon, 
  PuzzlePieceIcon, 
  HeartIcon 
} from "@heroicons/react/24/solid";
import CategoryCard from "../component/category-card";



const CATEGORIES = [
  {
    img: "/image/blogs/blog-2.webp",
    icon: HeartIcon,
    title: "Frontend Web Development",
    desc: "300 Books",
  },
  {
    img: "/image/blogs/blog-12.jpeg",
    icon: PuzzlePieceIcon,
    title: "Backend Web Development",
    desc: "200 Books",
  },
  {
    img: "/image/blogs/blog-10.jpg",
    icon: GlobeEuropeAfricaIcon,
    title: "3D MAX development",
    desc: "240 Books",
  },
  {
    img: "/image/blogs/blog-13.jpg",
    icon: MicrophoneIcon,
    title: "textbook English",
    desc: "100 Books",
  },
];

export function CoursesCategories() {
  return (
    <section className="container mx-auto px-8 py-36">
      <div className="mb-20 text-center">
        <h2 className="text-4xl font-bold text-gray-800 my-3">
        Books Categories
        </h2>
        <p className="text-lg text-gray-600 lg:w-6/12 mx-auto">
        A comprehensive collection of books designed to enable you to develop your study skills in a dynamic and flowering manner
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="relative grid h-full w-full place-items-center bg-gray-800 text-center rounded-lg shadow-lg overflow-hidden">
          <div className="absolute inset-0 h-full w-full bg-orange-500" />
          <div className="relative p-8 w-full">
            <p className="text-xs font-bold text-gray-600">
              HTML, CSS & Javascript
            </p>
            <h3 className="text-2xl text-white mt-9">
              Web Development Intro
            </h3>
            <p className="mt-4 mb-14 text-gray-600">
              Ready to start journey development?
            </p>
            <button className="px-4 py-2 text-sm bg-white text-gray-800 rounded hover:bg-gray-100">
              Enroll Now
            </button>
          </div>
        </div>
        <div className="col-span-1 flex flex-col gap-6">
          {CATEGORIES.slice(0, 2).map((props, key) => (
            <CategoryCard key={key} {...props} />
          ))}
        </div>
        <div className="col-span-1 flex flex-col gap-6">
          {CATEGORIES.slice(2, 4).map((props, key) => (
            <CategoryCard key={key} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CoursesCategories;
