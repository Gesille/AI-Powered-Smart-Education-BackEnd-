/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import QuizCard from "../quizedashboard/QuizCard";
import useGlobalContextProvider from "../../ContextApi";
import { useRouter } from "next/router";

const Projects = () => {
  const { allQuizzes = [], isLoadingObject } = useGlobalContextProvider();
  const router = useRouter();
  const { isLoading } = isLoadingObject;

  return (
    <div className="flex flex-col items-center justify-center py-20 min-h-screen">
      <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-12">
        My Projects
      </h1>

      {isLoading ? (
        <div className="text-gray-700 text-xl">Loading...</div>
      ) : allQuizzes.length === 0 ? (
        <div className="text-gray-700 text-xl">No projects available.</div>
      ) : (
        <div className="relative w-full max-w-6xl">
          {/* الحاوية القابلة للسحب */}
          <div
            className="flex space-x-0 overflow-x-scroll scrollbar-hidden snap-x snap-mandatory px-1"
            style={{
              WebkitOverflowScrolling: "touch",
            }}
          >
            {allQuizzes.map((quiz, index) => (
              <div
                key={quiz._id || index}
                className="flex-shrink-0 snap-center "
                style={{
                  width: "280px", // حجم ثابت للحاوية الخارجية
                }}
              >
                <div className="relative transition-transform duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl hover:rotate-1">
                  <QuizCard singleQuiz={quiz} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;

/* إضافة كود CSS في نفس الملف إن أمكن أو ملف CSS خارجي */

<style jsx>{`
  .scrollbar-hidden {
    scrollbar-width: none; /* لإخفاء شريط التمرير على Firefox */
    -ms-overflow-style: none; /* لإخفاء شريط التمرير على IE وEdge */
  }

  .scrollbar-hidden::-webkit-scrollbar {
    display: none; /* لإخفاء شريط التمرير على Chrome وSafari */
  }
`}</style>