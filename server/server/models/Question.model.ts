import mongoose, { Schema, Document } from 'mongoose';


export enum GameType {
  mcq = 'mcq',
  open_ended = 'open_ended',
}

interface IQuestion extends Document {
  question: string;
  answer: string;
  gameId: mongoose.Types.ObjectId; // مرجع إلى اللعبة
  options?: Array<string>;  // for mcq questions
  percentageCorrect?: number;  // for open_ended questions
  isCorrect?: boolean;  // for mcq questions
  questionType: GameType;
  userAnswer?: string;
}

const questionSchema = new Schema<IQuestion>({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  gameId: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true },
  options: [{ type: String }],
  percentageCorrect: { type: Number },
  isCorrect: { type: Boolean },
  questionType: { type: String, enum: Object.values(GameType), required: true },
  userAnswer: { type: String },
}, { timestamps: true });

const Question = mongoose.model<IQuestion>('Question', questionSchema);
export default Question;
