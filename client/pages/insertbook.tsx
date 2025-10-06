/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import React, { useState } from "react";
import AdminSidebar from "../components/Admin/sidebar/AdminSidebar";

import DashboardHeader from "@/components/Admin/DashboardHeader";
import InsertBook from "@/components/PageOfLib/app/(admin)/admin/insert";
import TeacherSidebar from "@/components/Admin/sidebar/TeacherSidebar";


type Props = {
  isDashboard?:boolean
};

const Page = (props: Props) => {
  const [open,setOpen] =useState(false);
  return (
    <div className="flex">
      <div className="1500px:w-[16%] w-1/5">
        <TeacherSidebar />
      </div>
      <div className="w-[85%]">
        <DashboardHeader open={open} setOpen={setOpen} />
        <InsertBook />

      </div>
    </div>
  );
};

export default Page;
