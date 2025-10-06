/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

import toast, { Toaster } from 'react-hot-toast';
import {
  useUpdateQuizMutation,
  useStoreUserQuizExperienceMutation,
  useGetQuizByIdQuery,
  useCalculatePointsMutation,
} from '@/redux/features/quize/quizApi';
import useGlobalContextProvider from '@/components/PageOfQuize/ContextApi';
import { useRouter } from 'next/router';
import { iconsData } from '@/components/PageOfQuize/iconsData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useSession } from 'next-auth/react';


// تعريف الواجهة للخصائص
interface QuizStartParentProps {
  setIsQuizEnded: (value: boolean) => void;
  setIndexOfQuizSelected: (index: number) => void;
  setCurrentQuestionIndex: (index: number) => void;
  setSelectedChoice: (choice: string | null) => void;
  score: number;
  setScore: (score: number) => void;
  indexOfQuizSelected: number | null;
}

interface IQuestion {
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
interface IQuiz {
  _id: string;
  icon: string;
  quizTitle: string;
  quizQuestions: IQuestion[];
}
interface User {
 
  name: string;
  email: string;
  image: string;
}



function QuizStartQuestions({
  onUpdateTime = () => {},
}: {
  onUpdateTime?: (time: number) => void;
}) {
  const time = 30;
  const router = useRouter();
  const quizId = router.query.id;
  const { data: session } = useSession(); // الحصول على بيانات الجلسة
  const user: User | null = session?.user ? {
    // تعيين قيمة افتراضية لـ id إذا لم تكن موجودة
    name: session.user.name || '',
    email: session.user.email || '',
    image: session.user.image || '',
  } : null;
  const [isSaving, setIsSaving] = useState(false);
  const { allQuizzes, setAllQuizzes } = useGlobalContextProvider();
  const { data: quizData, error, isLoading } = useGetQuizByIdQuery(quizId as string);
  const [calculatePoints] = useCalculatePointsMutation();
  const [storeUserQuizExperience] = useStoreUserQuizExperienceMutation();
  let savingInProgress = false;
 
  const quizQuestions = quizData?.quizQuestions || [];
  const choiceMap = ['A', 'B', 'C', 'D'];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [indexOfQuizSelected, setIndexOfQuizSelected] = useState<number | null>(null);
  const [isQuizEnded, setIsQuizEnded] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
 



  const [timer, setTimer] = useState<number>(time);
  let interval: NodeJS.Timeout;

  const [updateQuiz] = useUpdateQuizMutation();
 
  const getIcon = (iconName: string) => {
    // البحث عن الأيقونة في البيانات التي جلبتها
    const icon = iconsData.find((iconItem) => iconItem.faIcon.iconName === iconName);
    return icon ? icon.faIcon : iconsData[0].faIcon; // إرجاع الأيقونة المناسبة أو الأيقونة الافتراضية (faQuestion)
  };

  function startTimer() {
    clearInterval(interval);
    setTimer(time);

    interval = setInterval(() => {
      setTimer((currentTime) => {
        onUpdateTime(currentTime);
        if (currentTime === 0) {
          clearInterval(interval);
          return 0;
        }
        return currentTime - 1;
      });
    }, 1000);
  }

  


  async function saveDataIntoDB(updatedQuizData: IQuiz) {
    if (savingInProgress) return; // منع التكرار
    setIsSaving(true);
    savingInProgress = true;
    console.log('Saving in progress:', savingInProgress);
    try {
      const updatedQuestions = updatedQuizData.quizQuestions.map((question) => ({
        id: question.id,
        mainQuestion: question.mainQuestion,
        choices: question.choices,
        correctAnswer: question.correctAnswer,
        answeredResult: question.answeredResult >= 0 ? question.answeredResult : 0,
        statistics: { ...question.statistics },
      }));
  
      const res = await updateQuiz({
        id: updatedQuizData._id,
        updatedQuiz: {
          ...updatedQuizData,
          quizQuestions: updatedQuestions,
        },
      }).unwrap();
  
      
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to save quiz.');
    } finally {
      setIsSaving(false);
      savingInProgress = false;
    }
  }
  

  


  useEffect(() => {
    if (quizData) {
      setCurrentQuestionIndex(0);
      startTimer();
    }
    return () => {
      clearInterval(interval);
    };
  }, [quizData]);

  useEffect(() => {
    if (!isQuizEnded && timer === 0) {
      console.log('Timer:', timer);
      // تنفيذ العمليات فقط إذا لم ينتهِ الاختبار
      if (currentQuestionIndex < quizQuestions.length) {
        const currentQuizzes = [...allQuizzes];
        const currentQuiz = currentQuizzes[indexOfQuizSelected!];
        const currentQuestion = currentQuiz.quizQuestions[currentQuestionIndex];
  
        // تحديث الإحصائيات
        currentQuestion.statistics.totalAttempts += 1;
        currentQuestion.statistics.incorrectAttempts += 1;
  
        setAllQuizzes(currentQuizzes);
  
        if (currentQuestionIndex !== quizQuestions.length - 1) {
          setTimeout(() => {
            setCurrentQuestionIndex((current) => current + 1);
            startTimer();
          }, 1000);
        } else {
          endQuiz();
        }
      } else {
        endQuiz();
      }
    }
  }, [timer]);
  
  
  
  
  
  useEffect(() => {
    // تأكد من أن quizData موجودة قبل محاولة الوصول إليها
    if (quizData) {
      const quizIndexFound = allQuizzes.findIndex(
        (quiz) => quiz._id === quizData._id
      );
      setIndexOfQuizSelected(quizIndexFound);
    }
  }, [quizData, allQuizzes]);

  useEffect(() => {
    if (isQuizEnded) {
      const updatedQuizQuestions = quizData.quizQuestions.map((quizQuestion: IQuestion) => ({
        ...quizQuestion,
        statistics: { ...quizQuestion.statistics }, // تحديث الإحصائيات فقط
      }));
  
      const updatedQuizData = {
        ...quizData,
        quizQuestions: updatedQuizQuestions,
      };
      console.log('Quiz Ended:', isQuizEnded);
      saveDataIntoDB(updatedQuizData); // حفظ البيانات
      
    }
  }, [isQuizEnded]);
  


  function selectChoiceFunction(choiceIndexClicked: number) {
    const selected = choiceMap[choiceIndexClicked]; // تحويل الفهرس إلى الحرف (مثل "A", "B", ...)
    setSelectedChoice(selected); // تخزين الإجابة كسلسلة
  
    const currentAllQuizzes = [...allQuizzes]; // نسخ قائمة الاختبارات
  
    currentAllQuizzes[indexOfQuizSelected!] = {
      ...currentAllQuizzes[indexOfQuizSelected!], // نسخ الاختبار المحدد
      quizQuestions: currentAllQuizzes[indexOfQuizSelected!].quizQuestions.map(
        (question: any, index: any) => {
          if (index === currentQuestionIndex) {
            return { ...question, answeredResult: selected }; // تحديث السؤال الحالي بالإجابة كـ سلسلة
          }
          return question;
        }
      ),
    };
  
    setAllQuizzes(currentAllQuizzes);
    console.log('Selected Choice:', selected);
    console.log(
      'Correct Answer:',
      currentAllQuizzes[indexOfQuizSelected!].quizQuestions[currentQuestionIndex]
        .correctAnswer
    );
  }
  async function moveToTheNextQuestion() {
    const currentAllQuizzes = [...allQuizzes];
    const currentQuiz = currentAllQuizzes[indexOfQuizSelected!];
    console.log('Updated Quiz Data:', currentQuiz);
    const currentQuestion = { ...currentQuiz.quizQuestions[currentQuestionIndex] };
  
    // إنشاء نسخة جديدة من الإحصائيات
    const updatedStatistics = {
      ...currentQuestion.statistics,
      totalAttempts: currentQuestion.statistics.totalAttempts + 1,
      correctAttempts: currentQuestion.statistics.correctAttempts,
      incorrectAttempts: currentQuestion.statistics.incorrectAttempts,
    };
  
    if (selectedChoice !== currentQuestion.correctAnswer) {
      updatedStatistics.incorrectAttempts += 1;
      toast.error('Incorrect Answer');
    } else {
      updatedStatistics.correctAttempts += 1;
      setScore((prev) => prev + 1);
      toast.success('Awesome! Correct Answer');
    }
  
    // تحديث الإحصائيات في السؤال
    currentQuestion.statistics = updatedStatistics;
  
    // تحديث السؤال في الاختبار
    currentQuiz.quizQuestions[currentQuestionIndex] = currentQuestion;
    currentAllQuizzes[indexOfQuizSelected!] = currentQuiz;
  
    // إذا لم يكن السؤال الحالي هو الأخير، قم بحفظ البيانات المحدثة
    if (currentQuestionIndex < quizQuestions.length - 1) {
      await saveDataIntoDB(currentQuiz);
      handleNextQuestion();
    } else {
      // إذا كان السؤال الحالي هو الأخير، أنهِ الاختبار فقط
      endQuiz();
    }
  }
  


  
 
  
  

  function handleNextQuestion() {
    setTimeout(() => {
      setCurrentQuestionIndex((current) => current + 1);
      setSelectedChoice(null);
      startTimer(); 
    }, 1200);
  }
  async function endQuiz() {
    if (isQuizEnded || timer === 0) return; 
    clearInterval(interval);
    setTimer(0);
    setIsQuizEnded(true);
  
    const userAnswers = quizQuestions.map((question: IQuestion) => ({
      questionId: question.id,
      answer: question.answeredResult,
    }));
  
    try {
      const pointsResponse = await calculatePoints({ quizId, userAnswers }).unwrap();
      const points = pointsResponse.points;
  
      // استخدام كائن user العادي
      const experienceData = {
        userId: user?.name, // استخدام name من كائن user
        quizId: quizId,
        experience: points,
      };
  
      await storeUserQuizExperience(experienceData);
      toast.success('Experience stored successfully!');
    } catch (error) {
      toast.error('Error processing quiz results.');
    }
  }
  
  

  


 
  

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading quiz data</div>;

return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-10">
      {/* Background Video */}
      <video autoPlay loop muted className="absolute top-0 left-0 w-full h-full object-cover z-[-1]">
        <source src="/video/37585-414024825_small.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <Toaster toastOptions={{ duration: 1500, style: { padding: '12px', background: '#f0f0f0' } }} />

      {/* Header Section */}
      <div className="flex justify-between items-center w-full mb-5">
        <div className="flex items-center gap-4">
          {quizData && quizData.icon && (
            <FontAwesomeIcon icon={getIcon(quizData.icon)} size="3x" className="text-blue-600" />
          )}
          <h1 className="text-4xl font-bold text-gray-800">{quizData ? quizData.quizTitle : "Loading..."}</h1>
        </div>
        <div className="text-3xl font-bold text-red-600">{timer}s</div>
      </div>

      {/* Question Section */}
      <div className="mb-5 text-2xl font-semibold">
        <span className={`text-${currentQuestionIndex % 3 === 0 ? 'green-500' : currentQuestionIndex % 3 === 1 ? 'blue-500' : 'purple-500'}`}>
          Question {currentQuestionIndex + 1}:
        </span>
      </div>
      <p className="text-xl mb-5">{quizData?.quizQuestions[currentQuestionIndex]?.mainQuestion}</p>

      {/* Choices Section */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        {quizData?.quizQuestions[currentQuestionIndex]?.choices.map((choice: any, indexChoice: any) => (
          <div
            key={indexChoice}
            onClick={() => selectChoiceFunction(indexChoice)}
            className={`p-6 border rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer 
              ${selectedChoice === choiceMap[indexChoice] ? 'bg-blue-600 text-white' : 'bg-white hover:bg-blue-200'}`}
          >
            <span className="text-lg">{choice}</span>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <button
        onClick={moveToTheNextQuestion}
        disabled={isQuizEnded}
        className={`py-3 px-6 text-lg text-white font-semibold rounded-lg bg-blue-700 transition-opacity duration-200 
          ${isQuizEnded ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-800'}`}
      >
        Submit
      </button>

      {/* Score Component */}
      {isQuizEnded && (
        <ScoreComponent
          quizStartParentProps={{
            setIsQuizEnded,
            setIndexOfQuizSelected,
            setCurrentQuestionIndex,
            setSelectedChoice,
            score,
            setScore,
            indexOfQuizSelected,
          }}
        />
      )}
    </div>
);
  
  
}


export default QuizStartQuestions;

function ScoreComponent({ quizStartParentProps }: { quizStartParentProps: QuizStartParentProps }) {
  const { allQuizzes } = useGlobalContextProvider();
  const router = useRouter();
  const { indexOfQuizSelected } = quizStartParentProps;
  const {
    setIsQuizEnded,
    setIndexOfQuizSelected,
    setCurrentQuestionIndex,
    setSelectedChoice,
    setScore,
    score,
  } = quizStartParentProps;
  const numberOfQuestions =
  indexOfQuizSelected !== null
    ? allQuizzes[indexOfQuizSelected]?.quizQuestions?.length || 0
    : 0;


  function emojiIconScore() {
    const emojiFaces = [
      'quize/confused-emoji.png',
      'quize/happy-emoji.png',
      'quize/very-happy-emoji.png',
    ];
    const result = (score / numberOfQuestions) * 100;

    if (result < 25) {
      return emojiFaces[0];
    }
    if (result === 50) {
      return emojiFaces[1];
    }
    return emojiFaces[2];
  }

  function tryAgainFunction() {
    setIsQuizEnded(false);
    setCurrentQuestionIndex(0);
    setSelectedChoice(null);
    setScore(0);
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div className="flex flex-col gap-4 items-center justify-center w-full max-w-md p-6 bg-white border border-gray-200 rounded-md shadow-lg">
            <Image src={`/${emojiIconScore()}`} alt="" width={100} height={100} />
            <div className="flex flex-col gap-1 items-center">
                <span className="font-bold text-2xl">Your Score</span>
                <div className="text-[22px] text-center">
                    {score}/{numberOfQuestions}
                </div>
            </div>
            <button
                onClick={tryAgainFunction}
                className="p-2 bg-green-700 rounded-md text-white px-6"
            >
                Try Again
            </button>
            <div className="w-full flex flex-col gap-2 mt-3">
                <div className="flex gap-1 items-center justify-center">
                    <Image src="/quize/correct-answer.png" alt="" width={20} height={20} />
                    <span className="text-[14px]">Correct Answers: {score}</span>
                </div>
                <div className="flex gap-1 items-center justify-center">
                    <Image src="/quize/incorrect-answer.png" alt="" width={20} height={20} />
                    <span className="text-[14px]">
                        Incorrect Answers: {numberOfQuestions - score}
                    </span>
                </div>
            </div>
            <span
                onClick={() => {
                    router.push('/page_of_quize');
                }}
                className="text-green-700 select-none cursor-pointer text-sm mt-8"
            >
                Select Another Quiz
            </span>
        </div>
    </div>
);
}

