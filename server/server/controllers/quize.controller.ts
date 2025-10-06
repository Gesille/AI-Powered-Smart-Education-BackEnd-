import { Request, Response, NextFunction } from "express";

import ErrorHandler from "../utils/ErrorHandler";
import Quiz from "../models/quize.model";
import stringSimilarity from "string-similarity";
import mongoose from "mongoose";
import UserQuizExperience from "../models/UserQuizExperience.model";
import TopicCount from "../models/topic_count.model";
import Game from "../models/Game.model";
import Question from "../models/Question.model";
import { quizCreationSchema } from "../schemas/forms/quiz";
import axios from "axios";
import { z, ZodError } from "zod";
import { CatchAsyncError } from "../middleware/catchAsyncError";
import { checkAnswerSchema, endGameSchema } from "../schemas/questions";
import { generateMockData, generateQuestions, generateResponse } from "./openaiController.controller";
import QuestionModel from "../models/Question.model";

// جلب جميع الكويزات
export const getAllQuizzes = async (req: Request, res: Response) => {
  try {
    const quizzes = await Quiz.find();
    return res.status(200).json(quizzes);
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching quizzes",
      error: error instanceof Error ? error.message : error,
    });
  }
};

// إنشاء كويز جديد
export const createQuiz = async (req: Request, res: Response, next: NextFunction) => {
  const { icon, quizTitle, quizQuestions } = req.body;

  try {
    if (!icon || !quizTitle || !quizQuestions || quizQuestions.length === 0) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newQuiz = new Quiz({ icon, quizTitle, quizQuestions });
    await newQuiz.save();

    return res.status(201).json({
      message: "Quiz created successfully",
      quiz: newQuiz,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error creating quiz",
      error: error instanceof Error ? error.message : "Unexpected error occurred",
    });
  }
};

// تحديث كويز
export const updateQuiz = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    const updatedQuiz = await Quiz.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedQuiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    return res.status(200).json({
      message: "Quiz updated successfully",
      quiz: updatedQuiz,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error updating quiz",
      error: error instanceof Error ? error.message : error,
    });
  }
};

// حذف كويز
export const deleteQuiz = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const quiz = await Quiz.findById(id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    await quiz.deleteOne();
    return res.status(200).json({ message: "Quiz deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      message: "Error deleting quiz",
      error: error instanceof Error ? error.message : error,
    });
  }
};

// جلب كويز محدد بالـ ID
export const getQuizById = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const quiz = await Quiz.findById(id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    return res.status(200).json(quiz);
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching quiz",
      error: error instanceof Error ? error.message : error,
    });
  }
};





// حساب النقاط بناءً على إجابات المستخدم
export const calculatePoints = async (req: Request, res: Response) => {
  const { quizId } = req.params;
  const { userAnswers } = req.body;

  try {
    // جلب الكويز من قاعدة البيانات
    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    let totalPoints = 1;

    // حساب النقاط بناءً على الإجابات
    quiz.quizQuestions.forEach((question) => {
      const userAnswer = userAnswers.find((answer: any) => answer.questionId === question.id);
      if (userAnswer && userAnswer.answer === question.correctAnswer) {
        totalPoints += 1; // يمكن تعديل النقاط بناءً على الاحتياج
      }
    });

    return res.status(200).json({ points: totalPoints });
  } catch (error) {
    return res.status(500).json({
      message: "Error calculating points",
      error: error instanceof Error ? error.message : error,
    });
  }
};





export const storeUserQuizExperience = async (req: Request, res: Response) => {
  try {
    // التحقق من وجود userId من الجلسة (req.user)
    const userId = req.user?._id; // يُفترض أن middleware يضيف معلومات المستخدم في req.user
    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const { quizId, experience } = req.body;

    // التحقق من القيم المطلوبة
    if (!quizId || !experience) {
      return res.status(400).json({ message: "Quiz ID and experience are required" });
    }

    // التحقق من صحة userId و quizId كـ ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(quizId)) {
      return res.status(400).json({ message: "Invalid userId or quizId format" });
    }

    // إنشاء سجل جديد لتخزين الخبرة المكتسبة
    const newExperience = new UserQuizExperience({
      userId: new mongoose.Types.ObjectId(userId), // تحويل userId إلى ObjectId
      quizId: new mongoose.Types.ObjectId(quizId), // تحويل quizId إلى ObjectId
      experience,
      completedAt: new Date(),
    });

    // حفظ الخبرة في قاعدة البيانات
    await newExperience.save();

    return res.status(201).json({
      message: "User quiz experience stored successfully",
      experience: newExperience,
    });
  } catch (error) {
    console.error("Error saving user quiz experience:", error);
    return res.status(500).json({
      message: "Error saving user quiz experience",
      error: error instanceof Error ? error.message : error,
    });
  }
};



// الحصول على تجربة المستخدم لجميع الكويزات التي أكملها
export const getUserQuizExperiences = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    // جلب جميع التجارب المكتسبة مع تفاصيل الكويزات
    const experiences = await UserQuizExperience.find({ userId }).populate("quizId");

    if (experiences.length === 0) {
      return res.status(404).json({ message: "No experiences found for this user" });
    }

    return res.status(200).json({
      message: "User quiz experiences retrieved successfully",
      experiences,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching user quiz experiences",
      error: error instanceof Error ? error.message : error,
    });
  }
};







// الحصول على إجمالي الخبرة المكتسبة لمستخدم معين
export const getTotalExperience = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid User ID" });
    }

    const totalExperience = await UserQuizExperience.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: null, totalExperience: { $sum: "$experience" } } },
    ]);

    const experience = totalExperience.length > 0 ? totalExperience[0].totalExperience : 0;

    return res.status(200).json({
      message: "Total experience calculated successfully",
      totalExperience: experience,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error calculating total experience",
      error: error instanceof Error ? error.message : error,
    });
  }
};





interface Question {
  question: string;
  correct_answer: string;
  options: string[];
}

export const createGame = async (req: Request, res: Response) => {
  try {
    const { topic, gameType, amount } = quizCreationSchema.parse(req.body);
    console.log("Request Body:", req.body);

    // توليد الأسئلة
    let questions: any = [];
    const user_prompts = Array.from(
      { length: amount },
      (_, i) => `${topic} question ${i + 1}`
    );

    try {
      questions = await generateResponse(user_prompts, 150, gameType, amount, topic);
    } catch (apiError) {
      console.warn("API call failed, generating mock data instead.");
      questions = generateMockData(amount, topic, gameType);
    }

    // التحقق من صحة الأسئلة
    if (!questions.every((q: Question) => q.question && q.correct_answer && q.options?.length === 3)) {
      console.warn("Invalid or no questions generated by API. Using mock data.");
      questions = generateMockData(amount, topic, gameType);
    }

    console.log("Questions generated:", questions);

    // معالجة الأسئلة قبل الحفظ داخل اللعبة
    const processedQuestions = questions.map((question: Question) => {
      const options = [...question.options, question.correct_answer].sort(() => Math.random() - 0.5);

      return {
        question: question.question,
        answer: question.correct_answer,
        options,
        questionType: "mcq",
      };
    });

    // إنشاء اللعبة الجديدة مع الأسئلة
    const game = new Game({
      userId: req.user?._id, // Assuming middleware to attach user data
      topic,
      timeStarted: new Date(),
      gameType: gameType,
      questions: processedQuestions, // تخزين الأسئلة داخل اللعبة
    });

    const savedGame = await game.save();
    console.log("Game saved successfully:", savedGame);

    return res.status(200).json({ gameId: savedGame._id });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.issues });
    } else {
      console.error("Unexpected error:", error);
      return res.status(500).json({ error: "An unexpected error occurred." });
    }
  }
};







export const getGame = async (req: Request, res: Response) => {
  try {
    const gameId = req.params.gameId;

    // التحقق من وجود معرف اللعبة
    if (!gameId) {
      return res.status(400).json({ error: "You must provide a game id." });
    }

    // البحث عن اللعبة باستخدام معرفها
    const game = await Game.findById(gameId);

    // التحقق من وجود اللعبة
    if (!game) {
      return res.status(404).json({ error: "Game not found." });
    }

    // إرجاع اللعبة بما تحتويه من أسئلة
    return res.status(200).json({ game });
  } catch (error) {
    console.error("Error fetching game:", error);
    return res.status(500).json({ error: "An unexpected error occurred." });
  }
};



// دالة لإنهاء اللعبة
export const endGame = CatchAsyncError(async (req:Request, res:Response, next:NextFunction) => {
  // استخراج الـ gameId من جسم الطلب والتحقق باستخدام Zod
  const result = endGameSchema.safeParse(req.body);

  // إذا كانت البيانات غير صحيحة
  if (!result.success) {
    return next(new ErrorHandler("Invalid game ID", 400));  
  }

  const { gameId } = result.data;  // استخراج gameId بعد التحقق بنجاح

  // البحث عن اللعبة في قاعدة البيانات
  const game = await Game.findById(gameId);
  if (!game) {
    return res.status(404).json({ message: "Game not found" });
  }

  // تحديث بيانات اللعبة لإنهائها
  game.timeEnded = new Date();
  await game.save();

  return res.status(200).json({ message: "Game ended" });
});

export const checkAnswer =CatchAsyncError( async (req: Request, res: Response): Promise<void> => {
  try {
    const { questionId, userInput } = checkAnswerSchema.parse(req.body);

    // استعلام السؤال من قاعدة البيانات
    const question = await QuestionModel.findById(questionId);
    if (!question) {
      res.status(404).json({ message: "Question not found" });
      return;
    }

    // تحديث إجابة المستخدم
    question.userAnswer = userInput;

    if (question.questionType === "mcq") {
      const isCorrect = question.answer.toLowerCase().trim() === userInput.toLowerCase().trim();
      question.isCorrect = isCorrect;
      await question.save();
      res.status(200).json({ isCorrect });
    } else if (question.questionType === "open_ended") {
      let percentageSimilar = stringSimilarity.compareTwoStrings(
        question.answer.toLowerCase().trim(),
        userInput.toLowerCase().trim()
      );
      percentageSimilar = Math.round(percentageSimilar * 100);
      question.percentageCorrect = percentageSimilar;
      await question.save();
      res.status(200).json({ percentageSimilar });
    }
  } catch (error:any) {
    if (error instanceof ZodError) {
      res.status(400).json({ message: error.issues });
    } else {
      console.error("Unexpected error:", error);
      res.status(500).json({ message: "An unexpected error occurred." });
    }
  }
});



export const getGamesByTopic = async (req: Request, res: Response) => {
  try {
    const { topic } = req.params;
    const games = await Game.find({ topic }).populate('questions');
    res.status(200).json(games);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching games by topic', error });
  }
};




export const createQuestion = async (req: Request, res: Response) => {
  try {
    const { question, answer, gameId, options, questionType } = req.body;
    const userId = req.user?._id; // الحصول على userId من الجلسة

    // تحقق من وجود الـ userId
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const newQuestion = new Question({
      question,
      answer,
      gameId,
      options,
      questionType,
      createdBy: userId, // تخزين الـ userId الذي أنشأ السؤال
    });

    const savedQuestion = await newQuestion.save();
    res.status(201).json(savedQuestion);
  } catch (error) {
    res.status(500).json({ message: 'Error creating question', error });
  }
};


export const getQuestionsByGame = async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const questions = await Question.find({ gameId });
    res.status(200).json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching questions by game', error });
  }
};




export const getTopicCount = async (req: Request, res: Response) => {
  try {
    const { topic } = req.params;
    const topicCount = await TopicCount.findOne({ topic });
    if (!topicCount) {
      return res.status(404).json({ message: 'Topic not found' });
    }
    res.status(200).json(topicCount);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching topic count', error });
  }
};




// جلب عدد الألعاب التي أنشأها المستخدم من الجلسة
export const getGamesCountByUser = async (req: Request, res: Response) => {
  try {
    // الحصول على userId من الجلسة
    const userId = req.user?._id;

    // تحقق من وجود userId
    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    // التحقق من صحة userId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid User ID format" });
    }

    // حساب عدد الألعاب التي أنشأها المستخدم
    const gamesCount = await Game.countDocuments({ userId });

    return res.status(200).json({
      message: "Games count fetched successfully",
      gamesCount,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching games count",
      error: error instanceof Error ? error.message : error,
    });
  }
};




export const getGamesByUser = async (req: Request, res: Response) => {
  try {
    // الحصول على userId من الجلسة
    const userId = req.user?._id;

    // تحقق من وجود userId
    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    // التحقق من صحة userId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid User ID format" });
    }

    // جلب الألعاب المرتبطة بالمستخدم
    const games = await Game.find({ userId }).sort({ timeStarted: -1 }); // ترتيب حسب الأحدث

    if (games.length === 0) {
      return res.status(404).json({ message: "No games found for this user" });
    }

    return res.status(200).json({
      message: "Games fetched successfully",
      games,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching games",
      error: error instanceof Error ? error.message : error,
    });
  }
};
