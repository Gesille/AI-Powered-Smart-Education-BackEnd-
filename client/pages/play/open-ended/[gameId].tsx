/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import { useGetGameByIdQuery } from "@/redux/features/quize/quizApi";
import { Card, CardContent, Typography, Button, LinearProgress, Box, Grid } from "@mui/material";
import toast from "react-hot-toast";
import { UserAnswer } from "@/components/PageOfQuize/components/QuestionsList";
import BlankAnswerInput from "@/components/PageOfQuize/components/BlankAnswerInput";
import Link from "next/link";
import { cn } from "@/components/PageOfQuize/components/lib/utils";

const OpenEndedPage = () => {
  const router = useRouter();
  const { gameId } = router.query;

  if (!gameId || typeof gameId !== "string") {
    return <p>No gameId found or invalid.</p>;
  }

  const { data: game, error, isLoading } = useGetGameByIdQuery(gameId);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [hasEnded, setHasEnded] = useState(false);
  const [stats, setStats] = useState({ correct_answers: 0, wrong_answers: 0 });
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [userAnswer, setUserAnswer] = useState("");
  const [blankAnswer, setBlankAnswer] = useState("");

  useEffect(() => {
    if (!gameId) {
      toast.error("Invalid game ID");
    }
  }, [gameId]);

  useEffect(() => {
    if (!isLoading && (error || !game)) {
      router.push("/aiquize");
    }
  }, [isLoading, error, game, router]);

  const questions = game?.game?.questions || [];
  const currentQuestion = questions[questionIndex] || null;

  const handleNext = useCallback(() => {
    if (!currentQuestion) return;
  
    const isCorrect = blankAnswer.toLowerCase().trim() === currentQuestion.answer.toLowerCase().trim();
  
    setUserAnswers((prev) => [
      ...prev,
      {
        question: currentQuestion.question,
        selectedChoice: blankAnswer,
        correctAnswer: currentQuestion.answer,
        isCorrect,
      },
    ]);
  
    setStats((prev) => ({
      correct_answers: isCorrect ? prev.correct_answers + 1 : prev.correct_answers,
      wrong_answers: isCorrect ? prev.wrong_answers : prev.wrong_answers + 1,
    }));
  
    toast[isCorrect ? "success" : "error"](
      isCorrect ? "Correct! You got it right!" : "Incorrect! You got it wrong."
    );
  
    // Reset blankAnswer to empty after answering the question
    setBlankAnswer("");
  
    if (questionIndex + 1 >= questions.length) {
      setHasEnded(true);
    } else {
      setQuestionIndex((prev) => prev + 1);
    }
  }, [currentQuestion, blankAnswer, questionIndex]);
  
  

  if (isLoading) {
    return <LinearProgress />;
  }

  if (hasEnded) {
    const timeStarted = new Date(game.game.timeStarted).getTime();
    const timeEnded = Date.now();
    const elapsedSeconds = Math.floor((timeEnded - timeStarted) / 1000);

    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        height="100vh"
        sx={{
          textAlign: "center",
          background: "linear-gradient(to bottom right, #f9a8d4, #f472b6, #facc15)",
          color: "#ffffff",
          padding: 4,
          borderRadius: 3,
          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.25)",
        }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          🎉 Congratulations! 🎉
        </Typography>
        <Typography variant="h6" sx={{ fontSize: "1.2rem", marginBottom: 3 }}>
          You completed the quiz in{" "}
          <Typography component="span" fontWeight="bold" sx={{ color: "#fcd34d" }}>
            {elapsedSeconds} seconds
          </Typography>
          !
        </Typography>
        <Link
          href={{
            pathname: `/statistics/${game.game._id}`,
            query: { answers: encodeURIComponent(JSON.stringify(userAnswers)) },
          }}
          style={{ textDecoration: "none" }}
        >
          <Button
            variant="contained"
            sx={{
              background: "linear-gradient(to right, #fbbf24, #f59e0b)",
              color: "#ffffff",
              padding: "10px 20px",
              fontSize: "1rem",
              fontWeight: "bold",
              borderRadius: "8px",
              textTransform: "capitalize",
              boxShadow: "0 6px 15px rgba(251, 191, 36, 0.4)",
              "&:hover": {
                background: "linear-gradient(to right, #f59e0b, #d97706)",
                boxShadow: "0 8px 20px rgba(251, 191, 36, 0.6)",
              },
            }}
          >
            View Statistics
          </Button>
        </Link>
      </Box>
    );
  }

  if (!currentQuestion) {
    return <p>No questions found for this game.</p>;
  }

  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      sx={{
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        padding: 4,
      }}
    >
      <Box
        width="100%"
        maxWidth="800px"
        bgcolor="white"
        borderRadius="16px"
        boxShadow="0 10px 30px rgba(0, 0, 0, 0.2)"
        p={4}
        textAlign="center"
      >
        <Box
          display="flex"
          justifyContent="space-between"
          mb={3}
          pb={2}
          borderBottom="2px solid"
          borderColor="primary.main"
        >
          <Typography variant="subtitle1" fontWeight="bold">
            Topic:{" "}
            <Typography component="span" fontWeight="bold" color="primary.main">
              {game.topic}
            </Typography>
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Correct: {stats.correct_answers} | Wrong: {stats.wrong_answers}
          </Typography>
        </Box>

        <Card variant="outlined" sx={{ mb: 3, borderRadius: 3, borderColor: "primary.main" }}>
          <CardContent>
            <Typography variant="h6" color="primary">
              Question {questionIndex + 1} of {questions.length}
            </Typography>
            <Typography variant="body1" fontWeight="bold" sx={{ mt: 2 }}>
              <BlankAnswerInput
                answer={currentQuestion.answer}
                setBlankAnswer={setBlankAnswer}
              />
            </Typography>
          </CardContent>
        </Card>

        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={12}>
            <Button variant="contained" color="primary" onClick={handleNext} fullWidth>
              {questionIndex + 1 === questions.length ? "Finish" : "Next"}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default OpenEndedPage;
