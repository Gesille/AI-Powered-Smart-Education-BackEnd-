/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import useGlobalContextProvider from "../ContextApi";
import convertFromFaToText from "./convertFromFaToText";
import IconsComponents from "./QuizBuildPage/IconsComponents";
import QuizBuildNav from "./QuizBuildPage/QuizBuildNav";
import { Quiz, QuizQuestion } from "./QuizBuildPage/types";
import QuizBuildTitle from "./QuizBuildPage/QuizBuildTitle";
import QuizBuildQuestions from "./QuizBuildPage/QuizBuildQuestions";


function Page() {
  const prefixes = ["A", "B", "C", "D"];
  const { selectedIconObject, selectedQuizObject } = useGlobalContextProvider();
  const { selectedIcon } = selectedIconObject;
  const { selectedQuiz } = selectedQuizObject;
  const [focusFirst, setFocusFirst] = useState(true);

  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>(() => {
    if (selectedQuiz) {
      return selectedQuiz.quizQuestions;
    } else {
      return [
        {
          id: uuidv4(),
          mainQuestion: "",
          choices: prefixes.slice(0, 2).map((prefix) => prefix + ". "),
          correctAnswer: "",
          answeredResult: -1,
          statistics: {
            totalAttempts: 0,
            correctAttempts: 0,
            incorrectAttempts: 0,
          },
        },
      ];
    }
  });

  const [newQuiz, setNewQuiz] = useState<Quiz>(() => {
    if (selectedQuiz) {
      return selectedQuiz;
    } else {
      return {
        _id: "",
        icon: selectedIcon.faIcon,
        quizTitle: "",
        quizQuestions: quizQuestions,
      };
    }
  });

  useEffect(() => {
    setNewQuiz((prevQuiz) => ({
      ...prevQuiz,
      icon: convertFromFaToText(selectedIcon.faIcon),
      quizQuestions: quizQuestions,
    }));
  }, [quizQuestions, selectedIcon.faIcon]);

  function onChangeQuizTitle(text:any) {
    setNewQuiz((prevQuiz) => ({ ...prevQuiz, quizTitle: text }));
  }
  const quizTitleProps = {
    focusProp: { focus: focusFirst, setFocusFirst },
    onChangeQuizTitle,
  };

  const quizQuestionsProps = {
    focusProp: { focus: !focusFirst, setFocusFirst },
    quizQuestions,
    setQuizQuestions,
  };

  const quizNavBarProps = {
    quizQuestions,
    newQuiz,
    setNewQuiz,
  };
  return (
    <div className="relative mx-16 poppins">
      <IconsComponents />
      <QuizBuildNav {...quizNavBarProps} />
      <QuizBuildTitle {...quizTitleProps} />
      <QuizBuildQuestions {...quizQuestionsProps} />
    </div>
  );
}

export default Page;
