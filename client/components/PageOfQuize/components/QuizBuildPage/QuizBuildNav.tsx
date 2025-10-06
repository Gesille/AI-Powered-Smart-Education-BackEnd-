/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

import useGlobalContextProvider from "../../ContextApi";
import convertFromFaToText from "../convertFromFaToText";
import { QuizBuildNavProps, QuizQuestion } from "./types";
import { useCreateQuizMutation, useUpdateQuizMutation } from "@/redux/features/quize/quizApi";
import socketIO from 'socket.io-client';


const QuizBuildNav: React.FC<QuizBuildNavProps> = ({ newQuiz, setNewQuiz }) => {
  const { allQuizzes = [], setAllQuizzes, selectedQuizObject } = useGlobalContextProvider();
  const { selectedQuiz } = selectedQuizObject;
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const [createQuiz] = useCreateQuizMutation();
  const [updateQuiz] = useUpdateQuizMutation();
// Initialize the socket connection
const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });
  // دالة لإنشاء اختبار جديد
  async function handleCreateNewQuiz() {
    try {
      setIsLoading(true);
      const textIcon = convertFromFaToText(newQuiz.icon as IconDefinition);
      const quizWithTextIcon = { ...newQuiz, icon: textIcon };

      const response = await createQuiz(quizWithTextIcon).unwrap();

      const updatedQuiz = { ...newQuiz, _id: response.id, icon: textIcon };

      // التأكد من أن allQuizzes هو مصفوفة قبل استخدامه
      if (Array.isArray(allQuizzes)) {
        setAllQuizzes([...allQuizzes, updatedQuiz]);
      } else {
        console.error("allQuizzes is not an array", allQuizzes);
        toast.error("Failed to update the quizzes list.");
      }

      toast.success("The quiz has been created successfully!");
      socketId.emit("notification", {
        title: "New Quiz Created",
        message: `A new quiz (${updatedQuiz.quizTitle}) has been created successfully.`,
        userId: "adminUserId", // استبدل بـ userId الخاص بالمسؤول
      });
      // إفراغ الحقول
      setNewQuiz({
        quizTitle: "",
        icon: "",
        quizQuestions: [],
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to create a new quiz!");
    } finally {
      setIsLoading(false);
    }
  }

  // دالة لحفظ الاختبار (سواء كان جديدًا أو محدثًا)
  async function handleSaveQuiz() {
    if (newQuiz.quizTitle.trim().length === 0) {
      return toast.error("Please add a name for the quiz!");
    }

    const isValid = validateQuizQuestions(newQuiz.quizQuestions);
    if (!isValid.valid) {
      return toast.error("Validation failed: " + isValid.message);
    }

    if (selectedQuiz) {
      try {
        const textIcon = convertFromFaToText(newQuiz.icon as IconDefinition);
        const quizWithTextIcon = { ...newQuiz, icon: textIcon };

        await updateQuiz({ id: newQuiz._id, updatedQuiz: quizWithTextIcon }).unwrap();

        const updatedQuizzes = Array.isArray(allQuizzes) ? allQuizzes.map((quiz) =>
          quiz._id === newQuiz._id ? quizWithTextIcon : quiz
        ) : [];

        setAllQuizzes(updatedQuizzes);
        toast.success("The quiz has been saved successfully.");

        // إفراغ الحقول
        setNewQuiz({
          quizTitle: "",
          icon: "",
          quizQuestions: [],
        });
      } catch (error) {
        console.error(error);
        toast.error("Failed to update quiz.");
      }
    } else {
      handleCreateNewQuiz();
    }
  }

  return (
    <div className="poppins my-12 flex justify-between items-center">
      <div className="flex gap-2 items-center">
        <Image
          src="/quize/quiz-builder-icon.png"
          alt="Quiz Builder"
          height={50}
          width={50}
        />
        <span className="text-2xl">
          Quiz <span className="text-blue-900 font-bold">Builder</span>
        </span>
      </div>
      <button
        onClick={handleSaveQuiz}
        className="p-2 px-4 bg-blue-900 rounded-md text-white"
      >
        {isLoading ? "Loading..." : "Save"}
      </button>
    </div>
  );
};

// دالة للتحقق من الأسئلة واختيار الإجابات الصحيحة
function validateQuizQuestions(quizQuestions: QuizQuestion[]) {
  for (const question of quizQuestions) {
    if (!question.mainQuestion.trim()) {
      return { valid: false, message: "Please fill in the main question." };
    }

    if (question.choices.some((choice) => !choice.trim().substring(2))) {
      return { valid: false, message: "Please fill in all choices." };
    }

    if (question.correctAnswer.length === 0) {
      return { valid: false, message: "Please specify the correct answer." };
    }
  }
  return { valid: true };
}

export default QuizBuildNav;
