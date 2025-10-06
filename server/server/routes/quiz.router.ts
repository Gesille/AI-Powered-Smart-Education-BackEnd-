import express from "express";

import { isAuthenticated, authorizeRoles } from "../middleware/auth";
import {
  calculatePoints,
  checkAnswer,
  createGame,
  createQuestion,
  createQuiz,
  deleteQuiz,
  endGame,
  getAllQuizzes,
  getGame,
  getGamesByTopic,
  getGamesByUser,
  getGamesCountByUser,
  getQuestionsByGame,
  getQuizById,
  getTopicCount,
  storeUserQuizExperience,
  updateQuiz,
} from "../controllers/quize.controller";
import { generateQuestions, getGeneratedTopics } from "../controllers/openaiController.controller";


const quizRouter = express.Router();
quizRouter.post(
  "/store-user-quiz-experience",
  isAuthenticated,
  storeUserQuizExperience
);
// جلب جميع الكويزات
quizRouter.get(
  "/get-all-quize",
  isAuthenticated,
  authorizeRoles("admin", "teacher"),
  getAllQuizzes
);
quizRouter.get("/games/user", isAuthenticated, getGamesByUser);
quizRouter.get("/count",isAuthenticated, getGamesCountByUser);
quizRouter.get("/generate-topics", getGeneratedTopics);
quizRouter.post("/games",isAuthenticated, createGame);
quizRouter.post("/end-game",isAuthenticated,endGame);
quizRouter.post("/check-answer",isAuthenticated, checkAnswer);
quizRouter.get("/games/:gameId",isAuthenticated, getGame);
// Question Routes
quizRouter.post("/questions",isAuthenticated, createQuestion);

quizRouter.post("/generate",isAuthenticated,generateQuestions)
// إنشاء كويز جديد
quizRouter.post(
  "/create-quize",
  isAuthenticated,
  authorizeRoles("teacher"),
  createQuiz),


quizRouter.get("/games/:topic",isAuthenticated, getGamesByTopic);
// تحديث كويز
quizRouter.put(
  "/update-quize/:id",
  isAuthenticated,
  
  updateQuiz
);

// حذف كويز
quizRouter.delete(
  "/delete-quize/:id",
  isAuthenticated,
  authorizeRoles("teacher"),
  deleteQuiz
);

// جلب كويز معين
quizRouter.get("/get-quize-id/:id", isAuthenticated, getQuizById);

quizRouter.post("/calculate-points/:quizId", isAuthenticated, calculatePoints);

// Topic Count Routes
quizRouter.get("/topic-count/:topic",isAuthenticated, getTopicCount);

quizRouter.get(
  "/user-experiences/:userId",
  isAuthenticated,
  storeUserQuizExperience
);

quizRouter.get(
  "/total-experience/:userId",
  isAuthenticated,
  storeUserQuizExperience
);

export default quizRouter;
