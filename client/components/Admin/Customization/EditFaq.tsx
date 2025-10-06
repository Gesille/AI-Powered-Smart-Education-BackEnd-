/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useEditLayoutMutation, useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import { HiMinus, HiPlus } from "react-icons/hi";
import { AiOutlineDelete } from "react-icons/ai";
import { IoMdAddCircleOutline } from "react-icons/io";
import toast from "react-hot-toast";
import Loader from "@/pages/Loader/Loader";

type Props = {};

const EditFaq = (props: Props) => {
  const { data, isLoading ,refetch} = useGetHeroDataQuery("FAQ", {
    refetchOnMountOrArgChange: true,
  });
  const [editLayout, { isSuccess:layoutSuccess, error }] = useEditLayoutMutation();


  const [questions, setQuestions] = useState<any[]>([]);

  useEffect(() => {
    if (data) {
      setQuestions(data.layout.faq);
    }
    if(layoutSuccess){
        refetch();
        toast.success("FAQ updated successfully")
    }
    if(error){
        if("data" in error){
            const errorData = error as any;
        toast.error(errorData?.data?.message);
        }
    }
  }, [data,layoutSuccess,error]);

  const toggleQuestion = (id: any) => {
    setQuestions((prevQuestions) =>
      prevQuestions.map((q) => (q._id === id ? { ...q, active: !q.active } : q))
    );
  };

  const handleQuestionChange = (id: any, value: string) => {
    setQuestions((prevQuestions) =>
      prevQuestions.map((q) => (q._id === id ? { ...q, question: value } : q))
    );
  };

  const handleAnswerChange = (id: any, value: string) => {
    setQuestions((prevQuestions) =>
      prevQuestions.map((q) => (q._id === id ? { ...q, answer: value } : q))
    );
  };

  const newFaqHandler = () => {
    setQuestions([
      ...questions,
      {
        _id: Date.now().toString(),
        question: "",
        answer: "",
        active: false,
      },
    ]);
  };

  const areQuestionsUnchanged = (originalQuestion: any[], newQuestion: any[]) => {
    return JSON.stringify(originalQuestion) === JSON.stringify(newQuestion);
  };

  const isAnyQuestionEmpty = (questions: any[]) => {
    return questions.some((q) => q.question === "" || q.answer === "");
  };

  const handleEdit = async () => {
    if(!areQuestionsUnchanged(data.layout.faq,questions) && !isAnyQuestionEmpty(questions)){
         await editLayout({
            type:"FAQ",
            faq:questions,
         })
    }
  };

  return (
    <>
    {
        isLoading ? (
            <Loader />
        ):(
            <div className="w-[90%] 800px:w-[80%] m-auto mt-[80px] bg-gradient-to-r from-green-400 via-yellow-300 to-orange-400 p-5 rounded-lg shadow-lg">
      <div className="mt-12">
        <dl className="space-y-8">
          {questions.map((q: any) => (
            <div
              key={q._id}
              className={`${
                q._id !== questions[0]?._id && "border-t"
              } border-green-600 pt-6`}
            >
              <dt className="text-lg">
                <button
                  className="flex items-start text-black justify-between w-full text-left focus:outline-none"
                  onClick={() => toggleQuestion(q._id)}
                >
                  <input
                    className="flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#4eee6e] min-h-[45px] w-full text-[16px] font-sans font-semibold border-none"
                    value={q.question}
                    onChange={(e: any) =>
                      handleQuestionChange(q._id, e.target.value)
                    }
                    placeholder={"Add your question..."}
                  />
                  <span className="ml-6 flex-shrink-0">
                    {q.active ? (
                      <HiMinus className="h-6 w-6" />
                    ) : (
                      <HiPlus className="h-6 w-6" />
                    )}
                  </span>
                </button>
              </dt>
              {q.active && (
                <dd className="mt-2 pr-12">
                  <input
                    className="flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer bg-[#4eee6e] min-h-[45px] w-full text-[16px] font-sans font-semibold border-none"
                    value={q.answer}
                    onChange={(e: any) =>
                      handleAnswerChange(q._id, e.target.value)
                    }
                    placeholder={"Add your answer"}
                  />
                  <span className="ml-6 flex-shrink-0">
                    <AiOutlineDelete
                      className="text-black text-[18px] cursor-pointer"
                      onClick={() => {
                        setQuestions((prevQuestions) =>
                          prevQuestions.filter((item) => item._id !== q._id)
                        );
                      }}
                    />
                  </span>
                </dd>
              )}
            </div>
          ))}
        </dl>
        <br />
        <br />
        <IoMdAddCircleOutline
          className="text-black text-[25px] cursor-pointer"
          onClick={newFaqHandler}
        />
      </div>
      <div
        className={`flex items-center justify-center w-[100px] h-[40px] bg-green-600 text-black font-bold rounded-lg shadow-md transition duration-300 transform hover:scale-105 ${
          areQuestionsUnchanged(data?.layout?.faq, questions) ||
          isAnyQuestionEmpty(questions)
            ? "cursor-not-allowed opacity-50"
            : "cursor-pointer hover:bg-green-700"
        }rounded absolute bottom-5 right-10`}
        onClick={
          areQuestionsUnchanged(data?.layout?.faq, questions) ||
          isAnyQuestionEmpty(questions)
            ? () => null
            : handleEdit
        }
      >
        Save
      </div>
      
    </div>
        )
    }
    </>
  );
};

export default EditFaq;