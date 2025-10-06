import QuizCreationModal from "@/components/PageOfQuize/components/QuizCreation";
import React, { useEffect, useState } from "react";

export const metadata = {
  title: "Quiz | Quizzzy",
  description: "Quiz yourself on anything!",
};

interface Props {
  searchParams: {
    topic?: string;
  };
}

const Quiz = ({ searchParams }: Props) => {
  // تعيين قيمة ابتدائية لـ topic إذا لم يتم تحميله
  const [topic, setTopic] = useState<string>("General");
  const [open, setOpen] = useState(true); // جعل الـ modal مفتوحًا تلقائيًا عند تحميل الصفحة

  // تحميل الموضوع بعد استلامه من `searchParams`
  useEffect(() => {
    console.log("searchParams:", searchParams); // تحقق من قيم searchParams
    if (searchParams?.topic) {
      console.log("Setting topic from searchParams:", searchParams.topic); // تحقق من تعيين topic من searchParams
      setTopic(searchParams.topic);
    } else {
      console.log("No topic in searchParams, using default topic"); // التأكد من استخدام القيم الافتراضية
    }
  }, [searchParams]);

  // دالة لإغلاق الـ Modal
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      {/* تمرير `topic`, `open`, و `handleClose` لمكون الـ Modal */}
      <QuizCreationModal topic={topic} open={open} onClose={handleClose} />
    </div>
  );
};

export default Quiz;
