/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import React, { useState } from "react";
import TeacherSidebar from "../components/Admin/sidebar/TeacherSidebar";
import CreateCourse from "../components/Admin/Course/CreateCourse";
import QuizeBuild from "@/components/PageOfQuize/components/quizeBuild";



type Props = {};

const Page = (props: Props) => {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="flex">
      <div className="1500px:w-[16%] w-1/5">
        <TeacherSidebar />
      </div>
      <div className="w-[85%]">
        
        <QuizeBuild />
      </div>
    </div>
  );
};

export default Page;
