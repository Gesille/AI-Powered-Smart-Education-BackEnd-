/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
} from "@mui/material";
import { differenceInSeconds } from "date-fns";
import Link from "next/link";
import { useCheckAnswerMutation, useEndGameMutation } from "@/redux/features/quize/quizApi";
import toast from "react-hot-toast";
import MCQCounter from "./MCQCounter";

type Props = {
  game: {
    id: string;
    topic: string;
    timeStarted: string;
    questions: {
      id: string;
      question: string;
      options: string;
      selectedAnswer?: string; // تأكد من وجود هذا الحقل
      percentageCorrect?: number; // تأكد من وجود هذا الحقل
    }[];
  };
};

const MCQ = ({ game }: Props) => {
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [hasEnded, setHasEnded] = React.useState(false);
  const [stats, setStats] = React.useState({
    correct_answers: 0,
    wrong_answers: 0,
  });
  const [selectedChoice, setSelectedChoice] = React.useState<number>(0);
  const [now, setNow] = React.useState(new Date());

  const currentQuestion = React.useMemo(
    () => game.questions?.[questionIndex], // تحقق من وجود questions أولاً
    [questionIndex, game.questions]
  );
  
  console.log("hh",game.questions)
  

  // تأكد من أن الخيارات مصفوفة
  const options = React.useMemo(
    () => JSON.parse(currentQuestion?.options || "[]"),
    [currentQuestion]
  );

  const [checkAnswer, { isLoading: isChecking }] = useCheckAnswerMutation();
  const [endGame] = useEndGameMutation();

  React.useEffect(() => {
    const interval = setInterval(() => {
      if (!hasEnded) {
        setNow(new Date());
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [hasEnded]);

  const handleNext = async () => {
    try {
      if (!currentQuestion) return;
  
      const response = await checkAnswer({
        questionId: currentQuestion.id,
        userInput: options[selectedChoice],
      }).unwrap();
  
      const { isCorrect } = response;
  
      if (isCorrect) {
        setStats((prev) => ({
          ...prev,
          correct_answers: prev.correct_answers + 1,
        }));
        toast.success("Correct! You got it right!");
      } else {
        setStats((prev) => ({
          ...prev,
          wrong_answers: prev.wrong_answers + 1,
        }));
        toast.error("Incorrect! You got it wrong.");
      }
  
      if (questionIndex === game.questions.length - 1) {
        const endGameResponse = await endGame(game.id).unwrap();
        setHasEnded(true);
      } else {
        setQuestionIndex((prev) => prev + 1);
      }
    } catch (error) {
      console.error("Error in handleNext:", error);
      toast.error("Something went wrong.");
    }
  };
  

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      if (key === "1") setSelectedChoice(0);
      else if (key === "2") setSelectedChoice(1);
      else if (key === "3") setSelectedChoice(2);
      else if (key === "4") setSelectedChoice(3);
      else if (key === "Enter") handleNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleNext]);

  if (hasEnded) {
    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <Typography variant="h5" color="success.main">
          You completed the quiz in{" "}
          {differenceInSeconds(now, new Date(game.timeStarted))} seconds!
        </Typography>
        <Link href={`/statistics/${game.id}`}>
          <Button
            variant="contained"
            color="primary"
            style={{ marginTop: "10px" }}
          >
            View Statistics
          </Button>
        </Link>
      </div>
    );
  }
  console.log(game.questions); // تحقق من البيانات التي تصل


  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <Typography variant="subtitle1">
          Topic: <span style={{ fontWeight: "bold" }}>{game.topic}</span>
        </Typography>
        <MCQCounter
          correct_answers={stats.correct_answers}
          wrong_answers={stats.wrong_answers}
        />
      </div>
      <Card>
        <CardHeader>
          <Typography variant="h6">
            Question {questionIndex + 1} of {game.questions.length}
          </Typography>
        </CardHeader>
        <CardContent>
          <Typography variant="body1" style={{ marginBottom: "20px" }}>
            {currentQuestion?.question}
          </Typography>
          {options.map((option: string, index: number) => (
            <Button
              key={index}
              variant={selectedChoice === index ? "contained" : "outlined"}
              fullWidth
              onClick={() => setSelectedChoice(index)}
              style={{ marginBottom: "10px" }}
            >
              {index + 1}. {option}
            </Button>
          ))}
        </CardContent>
      </Card>
      <Button
        variant="contained"
        color="primary"
        onClick={handleNext}
        disabled={isChecking || hasEnded}
        style={{ marginTop: "20px" }}
      >
        {isChecking ? "Checking..." : "Next"}
      </Button>
    </div>
  );
};

export default MCQ;