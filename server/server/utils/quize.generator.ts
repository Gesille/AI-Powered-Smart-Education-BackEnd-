import { Model } from "mongoose";
import { IQuiz } from "../models/quize.model";

interface MonthlyQuizStats {
  month: string;
  totalQuizzes: number;
  totalAttempts: number;
  totalCorrectAttempts: number;
  totalIncorrectAttempts: number;
}

export async function generateDetailedQuizStatsForLast12Months(
    quizModel: Model<IQuiz>
  ): Promise<{ last12MonthsStats: MonthlyQuizStats[] }> {
    const last12MonthsStats: MonthlyQuizStats[] = [];
    const currentDate = new Date();
  
    for (let i = 11; i >= 0; i--) {
      const startDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      const endDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - i + 1, 0, 23, 59, 59);
  
      const monthYear = startDate.toLocaleString("default", {
        month: "short",
        year: "numeric",
      });
  
      try {
        const monthlyStats = await quizModel.aggregate([
          {
            $match: {
              createdAt: { $gte: startDate, $lt: endDate }, // استخدم createdAt هنا
            },
          },
          {
            $unwind: "$quizQuestions",
          },
          {
            $group: {
              _id: null,
              totalQuizzes: { $sum: 1 },
              totalAttempts: { $sum: { $ifNull: ["$quizQuestions.statistics.totalAttempts", 0] } },
              totalCorrectAttempts: { $sum: { $ifNull: ["$quizQuestions.statistics.correctAttempts", 0] } },
              totalIncorrectAttempts: { $sum: { $ifNull: ["$quizQuestions.statistics.incorrectAttempts", 0] } },
            },
          },
        ]);
  
        const stats = monthlyStats[0] || {
          totalQuizzes: 0,
          totalAttempts: 0,
          totalCorrectAttempts: 0,
          totalIncorrectAttempts: 0,
        };
  
        last12MonthsStats.push({
          month: monthYear,
          totalQuizzes: stats.totalQuizzes,
          totalAttempts: stats.totalAttempts,
          totalCorrectAttempts: stats.totalCorrectAttempts,
          totalIncorrectAttempts: stats.totalIncorrectAttempts,
        });
      } catch (error) {
        console.error("Error generating stats for month:", monthYear, error);
      }
    }
  
    return { last12MonthsStats };
  }
  
