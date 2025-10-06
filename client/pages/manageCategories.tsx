/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import React, { useState } from "react";

import CreateCourse from "../components/Admin/Course/CreateCourse";
import AdminSidebar from "@/components/Admin/sidebar/AdminSidebar";
import ManageCategories from "@/components/PageOfLib/app/(admin)/admin/ManageCategories";


type Props = {};

const Page = (props: Props) => {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="flex">
      <div className="1500px:w-[16%] w-1/5">
        <AdminSidebar />
      </div>
      <div className="w-[85%]">
        
        <ManageCategories />
      </div>
    </div>
  );
};

export default Page;
