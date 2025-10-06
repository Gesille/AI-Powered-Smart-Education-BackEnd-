/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faQuestion, IconDefinition } from '@fortawesome/free-solid-svg-icons'; // إضافة أيقونة الاستفهام
import useGlobalContextProvider from '../../ContextApi';
import convertToFaIcons from '../convertToFaIcons';

interface FocusProp {
  focus: boolean;
}

interface QuizBuildTitleProps {
  focusProp: FocusProp;
  onChangeQuizTitle: (title: string) => void;
}

const QuizBuildTitle: React.FC<QuizBuildTitleProps> = ({
  focusProp,
  onChangeQuizTitle,
}) => {
  const { openBoxToggle, selectedIconObject, selectedQuizObject } =
    useGlobalContextProvider();
  const { selectedQuiz } = selectedQuizObject;

  const [quizTitle, setQuizTitle] = useState<string>(() => {
    return selectedQuiz ? selectedQuiz.quizTitle : '';
  });

  const { focus } = focusProp;
  const quizTitleRef = useRef<HTMLInputElement>(null);

  const { openIconBox, setOpenIconBox } = openBoxToggle;
  const { selectedIcon, setSelectedIcon } = selectedIconObject;

  const handleTextInputChange = (text: string) => {
    setQuizTitle(text);
    onChangeQuizTitle(text);
  };

  useEffect(() => {
    if (focus && quizTitleRef.current) {
      quizTitleRef.current.focus();
    }
  }, [focus]);

  useEffect(() => {
    // تحقق من أن الأيقونة يتم تعيينها بشكل صحيح
    if (typeof selectedIcon.faIcon === 'string') {
      const newFaIcon = convertToFaIcons(selectedIcon.faIcon);
  
      // إذا كانت الأيقونة المحولة هي من نوع IconDefinition (كائن)، نقوم بتعيينها
      if (newFaIcon && newFaIcon instanceof Object) {
        setSelectedIcon({ ...selectedIcon, faIcon: newFaIcon });
      } else {
        // إذا لم تكن الأيقونة صالحة، نستخدم الأيقونة الافتراضية
        setSelectedIcon({ ...selectedIcon, faIcon: faQuestion });
      }
    }
  }, [selectedIcon, setSelectedIcon]);
  

  return (
    <div className="p-3 flex justify-between border border-blue-400 rounded-md">
      <div className="flex gap-2">
        <div className="flex gap-2 items-center">
          <div className="bg-yellow-500 px-4 py-1 rounded-md text-white">1</div>
          <span className="font-bold">Quiz Name : </span>
        </div>
        <input
          onChange={(e) => handleTextInputChange(e.target.value)}
          value={quizTitle}
          ref={quizTitleRef}
          className="outline-none border-b-2 pt-1 w-[300px] text-[13px]"
          placeholder="Enter the Name Of The Quiz..."
        />
      </div>
      <FontAwesomeIcon
        onClick={() => setOpenIconBox(true)}
        icon={selectedIcon.faIcon}
        height={40}
        width={40}
        className="text-white p-2 rounded-md bg-emerald-600 cursor-pointer"
      />
    </div>
  );
};

export default QuizBuildTitle;
