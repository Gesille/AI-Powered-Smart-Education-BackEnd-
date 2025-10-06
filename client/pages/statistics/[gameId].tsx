/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import React, { useState, useEffect } from "react";
import { Button as MUIButton, Typography, Card, CardContent } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartBar } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useRouter } from "next/router";
import { useGetGameByIdQuery } from "@/redux/features/quize/quizApi";
import QuestionsList from "@/components/PageOfQuize/components/QuestionsList";
import ResultsCard from "@/components/PageOfQuize/components/ResultsCard";

type UserAnswer = {
  question: string;
  selectedChoice: string;
  correctAnswer: string;
  isCorrect: boolean;
};

const Statistics = () => {
  const router = useRouter();
  const { gameId, answers } = router.query;

  if (!gameId || typeof gameId !== "string") {
    return <div>Game ID is missing or invalid!</div>;
  }

  const { data: game, isLoading, error } = useGetGameByIdQuery(gameId);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [accuracy, setAccuracy] = useState<number>(0);

  // فك ترميز الإجابات وتحليلها
  useEffect(() => {
    if (answers) {
      try {
        const decodedAnswers = decodeURIComponent(answers as string);
        const parsedAnswers: UserAnswer[] = JSON.parse(decodedAnswers);

        // حساب الإجابات الصحيحة
        const correctAnswers = parsedAnswers.filter((answer) => answer.isCorrect).length;
        setUserAnswers(parsedAnswers);
        setCorrectCount(correctAnswers);

        // حساب الدقة
        if (parsedAnswers.length > 0) {
          const accuracyValue = (correctAnswers / parsedAnswers.length) * 100;
          setAccuracy(Math.round(accuracyValue * 100) / 100); // تقريب إلى منزلتين عشريتين
        }
      } catch (error) {
        console.error("Failed to parse answers:", error);
      }
    }
  }, [answers]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !game) {
    router.push("/aiquize");
    return null;
  }

  return (
    <div className="p-8 mx-auto space-y-8 bg-gradient-to-r from-purple-300 via-blue-300 to-green-300 rounded-lg shadow-lg">
      {/* العنوان */}
      <div className="flex items-center justify-between mb-4">
        <Typography variant="h4" fontWeight="bold" className="text-gray-900 text-3xl">
          Game Summary
        </Typography>
        <Link href="/aiquize" passHref>
          <MUIButton
            variant="contained"
            color="secondary"
            startIcon={<FontAwesomeIcon icon={faChartBar} />}
            className="bg-red-500 hover:bg-red-600 transition duration-300 shadow-md"
          >
            Back to Home
          </MUIButton>
        </Link>
      </div>

      {/* البطاقات */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col">
          <ResultsCard accuracy={accuracy} />
        </div>

        <Card className="shadow-lg hover:shadow-xl transition-shadow rounded-lg flex flex-col justify-center items-center bg-white">
          <CardContent className="flex flex-col items-center text-center p-4">
            <Typography variant="h6" className="font-semibold text-purple-800 text-xl">
              Questions
            </Typography>
            <Typography variant="h4" className="text-purple-600 font-bold mt-2 text-2xl">
              {game.game.questions.length}
            </Typography>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow rounded-lg flex flex-col justify-center items-center bg-white">
          <CardContent className="flex flex-col items-center text-center p-4">
          <Typography variant="h6" className="font-semibold text-green-700 text-xl">
              Time
            </Typography>
            <Typography variant="body1" className="text-gray-600 mt-2 text-lg">
              {new Date(game.game.timeStarted ?? 0).toLocaleTimeString()} -{" "}
              {new Date(game.game.timeEnded ?? 0).toLocaleTimeString()}
            </Typography>

          </CardContent>
        </Card>
      </div>

      {/* قائمة الأسئلة */}
      <div>
        <Typography variant="h5" fontWeight="bold" className="text-gray-900 mb-4 text-2xl">
          Questions List
        </Typography>
        <QuestionsList gameId={gameId as string} userAnswers={userAnswers} />
      </div>
    </div>
  );
};

export default Statistics;
