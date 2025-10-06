import mongoose, { Schema, Document, Model } from "mongoose";

// تعريف واجهة لتجربة المستخدم في الكويز
export interface IUserQuizExperience extends Document {
  userId: Schema.Types.ObjectId; // رابط للمستخدم
  quizId: Schema.Types.ObjectId; // رابط للكويز
  experience: number;
  points: number; // الخبرة المكتسبة
  completedAt: Date; // تاريخ الانتهاء من الكويز
}

// تعريف الـ Schema لتخزين تجربة المستخدم في الكويز
const userQuizExperienceSchema = new Schema<IUserQuizExperience>({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: "User", // يشير إلى نموذج المستخدم
  },
  quizId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: "Quiz", // يشير إلى نموذج الكويز
  },
  experience: {
    type: Number,
    required: true,
  },
  completedAt: {
    type: Date,
    default: Date.now,
  },
  
});

// تعريف الموديل
const UserQuizExperience: Model<IUserQuizExperience> = mongoose.models.UserQuizExperience || mongoose.model<IUserQuizExperience>("UserQuizExperience", userQuizExperienceSchema);

export default UserQuizExperience;
