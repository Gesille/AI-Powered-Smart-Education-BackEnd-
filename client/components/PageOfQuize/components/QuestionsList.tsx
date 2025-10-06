/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useGetGameByIdQuery } from "@/redux/features/quize/quizApi";

export type UserAnswer = {
  question: string;
  selectedChoice: string;
  correctAnswer: string;
  isCorrect: boolean;
};

// تعريف نوع السؤال
interface Question {
  question: string;
  answer: string;
  options: string[];
  questionType: string;
  userAnswer?: string;
  percentageCorrect?: number;
  isCorrect?: boolean;
}

const QuestionsList = ({ gameId, userAnswers }: { gameId: string; userAnswers: UserAnswer[] }) => {
  const { data, isLoading, error } = useGetGameByIdQuery(gameId);

  if (isLoading) return <p className="text-center text-2xl">Loading...</p>;
  if (error) return <p className="text-center text-red-600 text-2xl">Error loading questions.</p>;

  const questions: Question[] = data?.game?.questions || [];

  // دمج الإجابات مع الأسئلة
  const mergedQuestions = questions.map((question) => {
    const userAnswer = userAnswers.find((answer) => answer.question === question.question);
    return {
      ...question,
      userAnswer: userAnswer ? userAnswer.selectedChoice : "",
      isCorrect: userAnswer ? userAnswer.isCorrect : false,
    };
  });

  return (
    <TableContainer className="mt-4 shadow-lg rounded-lg">
      <Table>
        <caption className="text-xl font-semibold mb-4">End of list.</caption>
        <TableHead className="bg-gradient-to-r from-purple-400 to-blue-400 text-white">
          <TableRow>
            <TableCell className="w-[10px] font-semibold text-xl">No.</TableCell>
            <TableCell className="font-semibold text-xl">Question & Correct Answer</TableCell>
            <TableCell className="font-semibold text-xl">Your Answer</TableCell>
            <TableCell className="font-semibold text-xl">Details</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {mergedQuestions.map((question, index) => (
            <TableRow key={index} className="hover:bg-gray-100 transition duration-300">
              <TableCell className="font-medium text-xl">{index + 1}</TableCell>
              <TableCell className="text-xl">
                {question.question} <br />
                <span className="font-semibold">Correct Answer: {question.answer}</span>
              </TableCell>
              <TableCell className="text-xl font-semibold">
                <span
                  className={`${question.isCorrect ? "text-green-600" : "text-red-600"}`}
                >
                  {question.userAnswer || "No answer provided"}
                </span>
                <br />
                <span
                  className={`text-sm ${
                    question.isCorrect ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {question.isCorrect ? "Correct" : "Incorrect"}
                </span>
              </TableCell>
              <TableCell className="text-xl">
                {question.questionType === "mcq" ? (
                  <span>Multiple Choice</span>
                ) : (
                  <span>Open Ended</span>
                )}
                <br />
                {typeof question.percentageCorrect === "number" && (
                  <span className="text-blue-600">
                    Accuracy: {question.percentageCorrect}%
                  </span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default QuestionsList;
