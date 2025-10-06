/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import useGlobalContextProvider from '../../ContextApi';
import QuizCard from './QuizCard';
import DropDown from './DropDown';
import PlaceHolder from './PlaceHolder';

// Define types for props
interface Quiz {
  _id: string;  // استخدام _id بدلاً من id
  quizTitle: string;
  quizQuestions: {
    _id: string;  // استخدام _id هنا أيضًا
    mainQuestion: string;
    choices: string[];
    correctAnswer: string;
    statistics: {
      totalAttempts: number;
      correctAttempts: number;
      incorrectAttempts: number;
    };
  }[];
  icon: string;
}

interface QuizzesAreaProps {
  props?: any; // Define specific props type if needed
}

function QuizzesArea({ props }: QuizzesAreaProps) {
  const { allQuizzes = [], userObject, isLoadingObject } = useGlobalContextProvider();
  const router = useRouter();
  const { isLoading } = isLoadingObject;

  return (
    <div className="poppins mx-12 mt-10">
      <div>
        {isLoading ? (
          <div>Loading...</div>
        ) : allQuizzes.length > 0 ? (
          <div>
            <DropDown />
            <h2 className="text-xl font-bold">My Quizzes</h2>
            <div className="mt-6 flex gap-4 flex-wrap justify-start">
              {/* Display existing quizzes */}
              {allQuizzes.map((quiz, index) => (
                <QuizCard key={quiz._id || index} singleQuiz={quiz} hideElements={['successRate', 'playButton']} />
              ))}

              {/* Add New Quiz Card at the end */}
              <div
                onClick={() => router.push('/createquize')}
                className="cursor-pointer justify-center items-center rounded-[10px] w-[230px] flex flex-col gap-2 border border-gray-100 bg-white p-4 hover:shadow-lg transition-all duration-300"
              >
                <Image
                  src={'/quize/add-quiz.png'}
                  width={160}
                  height={160}
                  alt="Add Quiz"
                />
                <span className="select-none opacity-60">Add a new Quiz</span>
              </div>
            </div>
          </div>
        ) : (
          <PlaceHolder />
        )}
      </div>
    </div>
  );
}

export default QuizzesArea;
