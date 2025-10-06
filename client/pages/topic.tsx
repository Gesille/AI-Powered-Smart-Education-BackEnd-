/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import React, { useState } from "react";
import AdminSidebar from "../components/Admin/sidebar/AdminSidebar";

import DashboardHeader from "@/components/Admin/DashboardHeader";
import Topic from "@/components/PageOfQuize/components/topic";



type Props = {
  isDashboard?:boolean
};

const Page = (props: Props) => {
  const [open,setOpen] =useState(false);
  return (
    <div className="flex">
      <div className="1500px:w-[16%] w-1/5">
        <AdminSidebar />
      </div>
      <div className="w-[85%]">
        <DashboardHeader open={open} setOpen={setOpen} />
        <Topic />

      </div>
    </div>
  );
};

export default Page;
