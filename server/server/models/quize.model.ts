import mongoose, { Schema, Document, Model } from "mongoose";

// تعريف واجهة لسؤال واحد
export interface IQuestion extends Document {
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
  updateStatistics: (isCorrect: boolean) => Promise<void>;
}

// تعريف واجهة للـ Quiz
export interface IQuiz extends Document {
  icon: string;
  quizTitle: string;
  quizQuestions: IQuestion[];
  createdAt:Date;
  updatedAt: Date;
}

// تعريف الـ Schema للسؤال
const questionSchema = new Schema<IQuestion>({
  id: { type: String, required: true },
  mainQuestion: { type: String, required: true },
  choices: { type: [String], required: true },
  correctAnswer: { type: String, required: true },
  answeredResult: { type: Number, default: -1 },
  statistics: {
    totalAttempts: { type: Number, default: 0 },
    correctAttempts: { type: Number, default: 0 },
    incorrectAttempts: { type: Number, default: 0 },
  },
});

// إضافة Method لتحديث الإحصائيات
questionSchema.methods.updateStatistics = async function (isCorrect: boolean) {
  this.statistics.totalAttempts += 1;
  if (isCorrect) {
    this.statistics.correctAttempts += 1;
  } else {
    this.statistics.incorrectAttempts += 1;
  }
  await this.save();
};

// تعريف الـ Schema للـ Quiz
const quizSchema = new Schema<IQuiz>({
  icon: { type: String, required: true }, // Assuming you store the icon as a string
  quizTitle: { type: String, required: true },
  quizQuestions: { type: [questionSchema], required: true },

  createdAt: { type: Date, default: Date.now },
},{
  timestamps: true, // يضيف createdAt و updatedAt تلقائيًا
});


// تعريف الموديل
const Quiz: Model<IQuiz> = mongoose.models.Quiz || mongoose.model<IQuiz>("Quiz", quizSchema);

export default Quiz;
