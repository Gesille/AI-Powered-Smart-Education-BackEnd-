// types.ts
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export interface QuizQuestion {
  id: string;
  mainQuestion: string;
  choices: string[];
  correctAnswer: string;
  answeredResult: number;
  statistics: {
    totalAttempts: number;
    correctAttempts: number;
    incorrectAttempts: number;
  };
}

export interface Quiz {
  _id?: string;
  quizTitle: string;
  icon: string | IconDefinition; // دعم النوعين
  quizQuestions: QuizQuestion[];
}

export interface QuizBuildNavProps {
  newQuiz: Quiz;
  setNewQuiz: React.Dispatch<React.SetStateAction<Quiz>>;
}
