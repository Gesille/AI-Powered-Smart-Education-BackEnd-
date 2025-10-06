/* eslint-disable react/display-name */
'use client';

import React, {
  useState,
  useEffect,
  useRef,
  createRef,
  forwardRef,
  useLayoutEffect,
  RefObject,
} from 'react';
import { v4 as uuidv4 } from 'uuid';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import toast, { Toaster } from 'react-hot-toast';
import Choices from './Choices';
import { QuizQuestion } from './types'; // استيراد QuizQuestion
import { faXmark } from '@fortawesome/free-solid-svg-icons';

interface QuizBuildQuestionsProps {
  focusProp: {
    focus: boolean;
    setFocusFirst: React.Dispatch<React.SetStateAction<boolean>>;
  };
  quizQuestions: QuizQuestion[];
  setQuizQuestions: React.Dispatch<React.SetStateAction<QuizQuestion[]>>;
}

function QuizBuildQuestions({
  focusProp,
  quizQuestions,
  setQuizQuestions,
}: QuizBuildQuestionsProps) {
  const prefixes = ['A', 'B', 'C', 'D'];
  const { focus, setFocusFirst } = focusProp;
  const endOfListRef = useRef<HTMLDivElement | null>(null);
  const textAreaRefs = useRef<RefObject<HTMLTextAreaElement>[]>(quizQuestions.map(() => createRef<HTMLTextAreaElement>()));

  function addNewQuestion() {
    setFocusFirst(false);

    const lastIndexQuizQuestions = quizQuestions.length - 1;
    if (quizQuestions[lastIndexQuizQuestions]?.mainQuestion.trim().length === 0) {
      toast.error(`The question ${lastIndexQuizQuestions + 1} is still empty!`);
      textAreaRefs.current[lastIndexQuizQuestions]?.current?.focus();
      return;
    }

    for (const choice of quizQuestions[lastIndexQuizQuestions]?.choices) {
      if (choice.substring(2).trim().length === 0) {
        return toast.error(`Please ensure that all previous choices are filled out!`);
      }
    }

    if (quizQuestions[lastIndexQuizQuestions]?.correctAnswer.length === 0) {
      return toast.error(`Please ensure to fill out the correct answer!`);
    }

    const newQuestion: QuizQuestion = {
      id: uuidv4(),
      mainQuestion: '',
      choices: prefixes.slice(0, 2).map((prefix) => prefix + ' '),
      correctAnswer: '',
      answeredResult: -1,
      statistics: {
        totalAttempts: 0,
        correctAttempts: 0,
        incorrectAttempts: 0,
      },
    };

    setQuizQuestions([...quizQuestions, newQuestion]);
    textAreaRefs.current = [...textAreaRefs.current, createRef<HTMLTextAreaElement>()];
  }

  function deleteQuestion(singleQuestion: QuizQuestion) {
    const updatedQuestions = quizQuestions.filter((question) => question.id !== singleQuestion.id);
    const updatedRefs = textAreaRefs.current.filter((_, index) => quizQuestions[index].id !== singleQuestion.id);
    textAreaRefs.current = updatedRefs;
    setQuizQuestions(updatedQuestions);
  }

  function handleInputChange(index: number, text: string) {
    const updatedQuestions = quizQuestions.map((question, i) => {
      if (index === i) {
        return { ...question, mainQuestion: text };
      }
      return question;
    });
    setQuizQuestions(updatedQuestions);
  }

  function updateTheChoicesArray(text: string, choiceIndex: number, questionIndex: number) {
    const updatedQuestions = quizQuestions.map((question, i) => {
      if (questionIndex === i) {
        const updatedChoices = question.choices.map((choice, j) => {
          if (choiceIndex === j) {
            return prefixes[j] + '. ' + text;
          }
          return choice;
        });
        return { ...question, choices: updatedChoices };
      }
      return question;
    });

    setQuizQuestions(updatedQuestions);
  }

  function updateCorrectAnswer(text: string, questionIndex: number) {
    const upperText = text.toUpperCase();
    if (['A', 'B', 'C', 'D'].includes(upperText) || upperText === '') {
      const questionsCopy = [...quizQuestions];
      questionsCopy[questionIndex].correctAnswer = upperText;
      setQuizQuestions(questionsCopy);
    }
  }

  useLayoutEffect(() => {
    if (endOfListRef.current && focus) {
      setTimeout(() => {
        endOfListRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [quizQuestions.length, focus]);

  useEffect(() => {
    const lastTextAreaIndex = quizQuestions.length - 1;
    if (lastTextAreaIndex >= 0) {
      const lastTextArea = textAreaRefs.current[lastTextAreaIndex]?.current;
      if (lastTextArea && focus) {
        lastTextArea.focus();
      }
    }
  }, [quizQuestions.length, focus]);

  return (
    <div className="p-3 mt-6 flex justify-between border border-blue-400 rounded-md relative">
      <Toaster toastOptions={{ style: { fontSize: '13px' } }} />
      <div className="flex gap-2 flex-col w-full">
        <div className="flex gap-2 items-center">
          <div className="bg-yellow-500 px-4 py-2 rounded-md text-white">2</div>
          <span className="font-bold">Quiz Questions : </span>
        </div>

        {quizQuestions.map((singleQuestion, questionIndex) => (
          <div ref={quizQuestions.length - 1 === questionIndex ? endOfListRef : null} key={singleQuestion.id} className="border ml-5 p-4 mt-4 flex-col border-green-700 border-opacity-50 rounded-md flex justify-center relative">
            <SingleQuestion questionIndex={questionIndex} value={singleQuestion.mainQuestion} ref={textAreaRefs.current[questionIndex]} onChange={(e) => handleInputChange(questionIndex, e.target.value)} />
            <Choices questionIndex={questionIndex} singleQuestion={singleQuestion} quizQuestions={quizQuestions} setQuizQuestions={setQuizQuestions} onChangeChoice={updateTheChoicesArray} prefixes={prefixes} />
            {questionIndex !== 0 && (
              <FontAwesomeIcon
              icon={faXmark}
              size="lg"
              className="text-red-600 absolute top-2 right-3 cursor-pointer"
              onClick={() => deleteQuestion(singleQuestion)}
            />
            )}
            <CorrectAnswer onChangeCorrectAnswer={(text) => updateCorrectAnswer(text, questionIndex)} singleQuestion={singleQuestion} />
          </div>
        ))}

        <div className="w-full flex justify-center mt-3">
          <button onClick={addNewQuestion} className="p-3 bg-orange-700 rounded-md text-white w-[210px] text-[13px]">
            Add a New Question
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuizBuildQuestions;

interface CorrectAnswerProps {
  onChangeCorrectAnswer: (text: string) => void;
  singleQuestion: QuizQuestion;
}

function CorrectAnswer({ onChangeCorrectAnswer, singleQuestion }: CorrectAnswerProps) {
  const [correctAnswerInput, setCorrectAnswerInput] = useState<string>(singleQuestion.correctAnswer || '');

  function handleOnChangeInput(text: string) {
    const upperText = text.toUpperCase();
    if (['A', 'B', 'C', 'D'].includes(upperText) || upperText === '') {
      setCorrectAnswerInput(upperText);
      onChangeCorrectAnswer(upperText);
    }
  }

  return (
    <div className="flex gap-1 items-center mt-3">
      <div className="text-[15px]">Correct Answer</div>
      <div className="border border-gray-200 rounded-md p-1 w-full">
        <input
          value={correctAnswerInput}
          maxLength={1}
          onChange={(e) => handleOnChangeInput(e.target.value)}
          className="p-3 outline-none w-full text-[13px]"
          placeholder="Add the correct answer..."
        />
      </div>
    </div>
  );
}

interface SingleQuestionProps {
  questionIndex: number;
  value: string;
  onChange: React.ChangeEventHandler<HTMLTextAreaElement>;
}

const SingleQuestion = forwardRef<HTMLTextAreaElement, SingleQuestionProps>(
  ({ questionIndex, value, onChange }, ref) => (
    <div className="w-full mr-5 mt-3">
      <div className="flex items-center gap-3">
        <div className="flex gap-2 text-[15px] border-gray-200">
          <span>Question</span>
          <span>{questionIndex + 1}</span>
        </div>
        <textarea
          className="border border-gray-200 rounded-md p-3 ml-3 w-full h-[50px] resize-none text-[13px] outline-none"
          placeholder="Your Question Here..."
          value={value}
          onChange={onChange}
          ref={ref}
        />
      </div>
    </div>
  )
);

