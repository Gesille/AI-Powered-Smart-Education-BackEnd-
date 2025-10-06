/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import React, { useEffect, useState } from "react";
import { HiMinus, HiPlus } from "react-icons/hi";

type Props = {};

const faq = (props: Props) => {
  const { data } = useGetHeroDataQuery("FAQ", {});
  const [activeQusetion, setActiveQusetion] = useState(null);
  const [questions, setQusetions] = useState<any[]>([]);

  useEffect(() => {
    if (data) {
      setQusetions(data.layout.faq);
    }
  }, [data]);

  const toggleQusetion = (id: any) => {
    setActiveQusetion(activeQusetion === id ? null : id);
  };

  return (
    <div>
      <div className="w-[90%] md:w-[80%] m-auto">
        <h1 className="text-[25px]  text-black font-[500] font-Poppins text-center py-2 md:text-[40px]">
          Frequently Asked Questions
        </h1>
        <div className="mt-12">
          <dl className="space-y-8">
            {questions.map((q) => (
              <div
                key={q.id}
                className={`${
                  q._id !== questions[0]?._id && "border-t"
                } border-gray-300 pt-6`}
              >
                <dt className="text-lg">
                  <button
                    className="flex items-start justify-between w-full text-left focus:outline-none"
                    onClick={() => toggleQusetion(q._id)}
                  >
                    <span className="font-medium text-blue-700">{q.question}</span>
                    
                    <span className="ml-6 flex-shrink-0">
                      {activeQusetion === q._id ? (
                        <HiMinus className="h-6 w-6 text-pink-700" />
                      ) : (
                        <HiPlus className="h-6 w-6 text-purple-700" />
                      )}
                    </span>
                  </button>
                </dt>
                {activeQusetion === q._id && (
                  <dd className="mt-2 pr-12">
                    <p className="text-base font-serif text-black">
                      {q.answer}
                    </p>
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
        <br />
        <br />
        <br />
      </div>
    </div>
  );
};

export default faq;
