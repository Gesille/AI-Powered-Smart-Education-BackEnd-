/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import React from "react";
import MainCategories from "@/components/university/components/MainCategories";
import FeaturedPosts from "../components/FeaturedPosts";
import PostList from "../components/PostList";
// import FeaturedPosts from "../components/FeaturedPosts";

const Homepage: React.FC = () => {
  return (
    <div className="mt-4 flex flex-col gap-4">
      {/* BREADCRUMB */}
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <span>•</span>
        <span className="text-blue-800">Blogs and Articles</span>
      </div>

      {/* INTRODUCTION */}
      <div className="flex items-center justify-between mt-10">
        {/* titles */}
        <div className="text-center md:text-left max-w-3xl">
          <h1 className="text-gray-800 text-2xl md:text-5xl lg:text-6xl font-bold animate__animated animate__fadeIn animate__delay-1s">
          High-level education according to the latest scientific techniques
          </h1>
          <p className="mt-8 text-md md:text-xl animate__animated animate__fadeIn animate__delay-2s">
          Best Choice for Science and Knowledge Latest Educational Equipment and Cadres
          </p>
        </div>

        {/* animated button with rotating text */}
        <Link href="write" className="hidden md:block relative animate__animated animate__fadeIn animate__delay-3s">
          <div className="relative flex items-center justify-center w-20 h-20 rounded-full">
            <div className="absolute w-70 h-70 flex items-center justify-center">
              <svg
                viewBox="0 0 200 200"
                width="200"
                height="200"
                className="text-lg tracking-widest"
              >
                <path
                  id="circlePath"
                  fill="none"
                  d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                />
                <text>
                  <textPath href="#circlePath" startOffset="0%">
                    H P U Education •
                  </textPath>
                  <textPath href="#circlePath" startOffset="50%">
                    Unlimited Learning •
                  </textPath>
                </text>
              </svg>
            </div>
            <button className="absolute top-0 left-0 right-0 bottom-0 m-auto w-30 h-30 bg-white rounded-full flex items-center justify-center">
              <img
                src="/univ/hpu.png" // ضع هنا رابط الصورة
                alt="HPU Logo"
                className="w-30 h-30 object-cover rounded-full"
              />
            </button>
          </div>
        </Link>
      </div>

      {/* CATEGORIES */}
      <MainCategories />
      <FeaturedPosts />
<div className="">
  <h1 className="my-8 text-2xl text-gray-600">Recent Posts</h1>
<PostList />
</div>
      {/* CSS animations */}
      <style jsx>{`
        @keyframes spin-slow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        svg {
          animation: spin-slow 20s linear infinite; /* 20s لتدوير النص ببطء */
        }
      `}</style>
    </div>
  );
};

export default Homepage;
