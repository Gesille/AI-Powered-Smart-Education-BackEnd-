/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import React, { useState } from "react";


import AdminSidebar from "@/components/Admin/sidebar/AdminSidebar";


import ManageOrder from "@/components/PageOfLib/app/(admin)/admin/ManageOrder";
import TeacherSidebar from "@/components/Admin/sidebar/TeacherSidebar";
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
