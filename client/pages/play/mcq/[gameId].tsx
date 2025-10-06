/* eslint-disable react-hooks/exhaustive-deps */
import { useRouter } from "next/router";
import { useGetGameByIdQuery } from "@/redux/features/quize/quizApi";
import { Card, CardContent, Typography, Button, LinearProgress, Box, Grid } from "@mui/material";

import Link from "next/link";
import toast from "react-hot-toast";
import React, { useState, useEffect, useCallback } from "react";

type UserAnswer = {
  question: string;
  selectedChoice: string;
  correctAnswer: string;
  isCorrect: boolean;
};

const MCQPage = () => {
  const router = useRouter();
  const { gameId } = router.query;

  const isGameIdValid = gameId && typeof gameId === "string";
  const { data: game, isLoading, error } = useGetGameByIdQuery(isGameIdValid ? gameId : "");

  const [questionIndex, setQuestionIndex] = useState(0);
  const [hasEnded, setHasEnded] = useState(false);
  const [stats, setStats] = useState({ correct_answers: 0, wrong_answers: 0 });
  const [selectedChoice, setSelectedChoice] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  useEffect(() => {
    if (!isGameIdValid) {
      toast.error("Invalid game ID");
    }
  }, [isGameIdValid]);

  useEffect(() => {
    if (!isLoading && (error || !game)) {
      router.push("/aiquize");
    }
  }, [isLoading, error, game, router]);

  const questions = game?.game?.questions || [];
  const currentQuestion = questions[questionIndex] || null;

  const options = currentQuestion?.options || [];

  const handleNext = useCallback(() => {
    if (!currentQuestion) return;

    const isCorrect = options[selectedChoice] === currentQuestion.answer;

    // تخزين الإجابة
    setUserAnswers((prev) => [
      ...prev,
      {
        question: currentQuestion.question,
        selectedChoice: options[selectedChoice],
        correctAnswer: currentQuestion.answer,
        isCorrect,
      },
    ]);

    // تحديث الإحصائيات
    setStats((prev) => ({
      correct_answers: isCorrect ? prev.correct_answers + 1 : prev.correct_answers,
      wrong_answers: isCorrect ? prev.wrong_answers : prev.wrong_answers + 1,
    }));

    toast[isCorrect ? "success" : "error"](
      isCorrect ? "Correct! You got it right!" : "Incorrect! You got it wrong."
    );

    // التحقق من نهاية اللعبة
    if (questionIndex + 1 >= questions.length) {
      setHasEnded(true);
    } else {
      setQuestionIndex((prev) => prev + 1);
      setSelectedChoice(0);
    }
  }, [currentQuestion, options, selectedChoice, questionIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "1":
          setSelectedChoice(0);
          break;
        case "2":
          setSelectedChoice(1);
          break;
        case "3":
          setSelectedChoice(2);
          break;
        case "4":
          setSelectedChoice(3);
          break;
        case "Enter":
          handleNext();
          break;
        default:
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleNext]);

  if (!isGameIdValid) {
    return <p>No valid gameId provided.</p>;
  }

  if (isLoading) {
    return <LinearProgress />;
  }

  if (hasEnded) {
    // تحويل وقت البداية من القاعدة الزمنية إلى رقم صحيح (timestamp)
    const timeStarted = new Date(game.game.timeStarted).getTime();
    const timeEnded = Date.now(); // الوقت الحالي بوحدة الملي ثانية
    const elapsedSeconds = Math.floor((timeEnded - timeStarted) / 1000); // الفرق بوحدة الثواني
  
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
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
          sx={{
            background: "linear-gradient(to right, #fcd34d, #fbbf24)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 2,
          }}
        >
          🎉 Congratulations! 🎉
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontSize: "1.2rem",
            marginBottom: 3,
            color: "rgba(255, 255, 255, 0.85)",
          }}
        >
          You completed the quiz in{" "}
          <Typography
            component="span"
            fontWeight="bold"
            sx={{
              color: "#fcd34d",
            }}
          >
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
            Topic: {" "}
            <Typography component="span" fontWeight="bold" color="primary.main">
              {game.topic}
            </Typography>
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Correct: {stats.correct_answers} | Wrong: {stats.wrong_answers}
          </Typography>
        </Box>

        <Card
          variant="outlined"
          sx={{
            mb: 3,
            borderRadius: 3,
            borderColor: "primary.main",
            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <CardContent>
            <Typography variant="h6" color="primary">
              Question {questionIndex + 1} of {questions.length}
            </Typography>
            <Typography variant="body1" fontWeight="bold" sx={{ mt: 2 }}>
              {currentQuestion.question}
            </Typography>
          </CardContent>
        </Card>

        <Grid container spacing={2} justifyContent="center">
          {options.map((option: string, index: number) => (
            <Grid item xs={12} sm={6} key={index}>
              <Button
                fullWidth
                variant={selectedChoice === index ? "contained" : "outlined"}
                onClick={() => setSelectedChoice(index)}
                sx={{
                  textAlign: "left",
                  py: 1.5,
                  borderRadius: 3,
                  backgroundColor: selectedChoice === index ? "primary.main" : "transparent",
                  color: selectedChoice === index ? "white" : "text.primary",
                  "&:hover": {
                    backgroundColor: selectedChoice === index ? "primary.dark" : "grey.100",
                  },
                  transition: "background-color 0.3s ease",
                }}
              >
                {index + 1}. {option}
              </Button>
            </Grid>
          ))}
        </Grid>

        <Button
          variant="contained"
          color="primary"
          onClick={handleNext}
          fullWidth
          sx={{
            mt: 4,
            py: 1.5,
            borderRadius: 3,
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
            "&:hover": {
              boxShadow: "0 6px 20px rgba(0, 0, 0, 0.25)",
            },
          }}
        >
          {questionIndex + 1 === questions.length ? "Finish" : "Next"}
        </Button>
      </Box>
    </Box>
  );
};

export default MCQPage;
