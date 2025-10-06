/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import { faEllipsis, faPlay } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from 'next/router';  // استيراد useRouter
import convertToFaIcons from '../convertToFaIcons';
import useGlobalContextProvider from '../../ContextApi';
import toast from 'react-hot-toast';

interface Statistics {
  totalAttempts: number;
  correctAttempts: number;
}

interface QuizQuestion {
  id: string;
  question: string;
  statistics: Statistics;
}

interface Quiz {
  _id: string;
  quizTitle: string;
  quizQuestions: QuizQuestion[];
  icon: string;
}

interface QuizCardProps {
  singleQuiz: Quiz;
  hideElements?: string[];
}

function successRate(singleQuiz: Quiz): number {
  let correctQuestions = 0;
  let totalAttempts = 0;

  singleQuiz.quizQuestions.forEach((question) => {
    totalAttempts += question.statistics.totalAttempts;
    correctQuestions += question.statistics.correctAttempts;
  });

  return totalAttempts > 0
    ? Math.ceil((correctQuestions / totalAttempts) * 100)
    : 0;
}

function QuizCard({ singleQuiz, hideElements = [] }: QuizCardProps) {
  const {
    dropDownToggleObject,
    threeDotsPositionsObject,
    selectedQuizObject,
  } = useGlobalContextProvider();

  const { setDropDownToggle } = dropDownToggleObject;
  const { setSelectedQuiz } = selectedQuizObject;

  const { quizTitle, quizQuestions, icon, _id } = singleQuiz;
  
  const totalQuestions = quizQuestions.length;
  const globalSuccessRate = successRate(singleQuiz);

  const router = useRouter(); // استخدام useRouter

  function openDropDownMenu(event: React.MouseEvent) {
    const xPos = event.clientX;
    const yPos = event.clientY;

    threeDotsPositionsObject.setThreeDotsPositions({ x: xPos, y: yPos });
    event.stopPropagation();
    setDropDownToggle(true);
    setSelectedQuiz(singleQuiz);
  }

  function startQuiz() {
    if (singleQuiz._id) {  // تحقق من أن _id موجود
      router.push(`/quiz-start/${singleQuiz._id}`);  // تمرير _id
    } else {
      toast.error("Quiz ID is undefined!");
    }
  }
  
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105 hover:shadow-xl duration-300 w-[200px]">
      {/* Image Container */}
      <div className="relative bg-gradient-to-r from-blue-500 to-indigo-500 w-full h-40 flex justify-center items-center rounded-t-xl">
        {/* More Options Icon */}
        <div className="absolute cursor-pointer top-3 right-3">
          <FontAwesomeIcon
            className="text-white"
            height={18}
            width={18}
            icon={faEllipsis}
            onClick={openDropDownMenu}
          />
        </div>
        {/* Quiz Icon */}
        <FontAwesomeIcon
          className="text-white text-4xl"
          width={120}
          height={120}
          icon={convertToFaIcons(icon)}
        />
      </div>

      {/* Title and Questions */}
      <div className="p-4 text-center">
        <h3 className="font-semibold text-xl text-gray-900">{quizTitle}</h3>
        <p className="text-sm text-gray-600">{totalQuestions} question(s)</p>
      </div>

      {/* Footer Area */}
      <div
        className={`flex ${hideElements.includes('successRate') && hideElements.includes('playButton') ? 'justify-center' : 'justify-between'} items-center p-4 bg-gray-50 rounded-b-xl space-x-2`}
      >
        {/* Success rate area */}
        {!hideElements.includes('successRate') && (
          <div className="flex items-center gap-2">
            <Image src="/quize/target-777.png" width={20} height={20} alt="Success rate" />
            <span className="text-sm text-gray-700">Success rate: {globalSuccessRate}%</span>
          </div>
        )}

        {/* Play Button */}
        {!hideElements.includes('playButton') && (
          <div
            onClick={startQuiz} // استخدام startQuiz هنا
            className="rounded-full w-10 h-10 bg-pink-600 flex items-center justify-center cursor-pointer hover:bg-pink-700 transition-colors duration-200"
          >
            <FontAwesomeIcon
              className="text-white"
              width={18}
              height={18}
              icon={faPlay}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizCard;