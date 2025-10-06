import mongoose, { Schema } from "mongoose";
import { GameType } from "./Question.model";

interface IQuestion {
  question: string;
  answer: string;
  options?: Array<string>;
  percentageCorrect?: number;
  isCorrect?: boolean;
  questionType: GameType;
  userAnswer?: string;
}

interface IGame extends Document {
  userId: mongoose.Types.ObjectId; // مرجع إلى المستخدم
  questions: Array<IQuestion>; // تخزين الأسئلة مباشرة داخل اللعبة
  timeStarted: Date;
  topic: string;
  timeEnded?: Date;
  gameType: GameType;
}

const gameSchema = new Schema<IGame>(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    questions: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
        options: [{ type: String }],
        percentageCorrect: { type: Number },
        isCorrect: { type: Boolean },
        questionType: { type: String, enum: Object.values(GameType), required: true },
        userAnswer: { type: String },
      },
    ],
    timeStarted: { type: Date, required: true },
    topic: { type: String, required: true },
    timeEnded: { type: Date },
    gameType: { type: String, enum: Object.values(GameType), required: true },
  },
  { timestamps: true }
);

gameSchema.index({ userId: 1 });

const Game = mongoose.model<IGame>('Game', gameSchema);
export default Game;
