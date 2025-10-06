/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import React, { useState } from "react";


import AdminSidebar from "@/components/Admin/sidebar/AdminSidebar";

import ManageBooks from "@/components/PageOfLib/app/(admin)/admin/ManageBooks";
import TeacherSidebar from "@/components/Admin/sidebar/TeacherSidebar";
import ManageUsers from "@/components/PageOfLib/app/(admin)/admin/ManageUsers";


type Props = {};

const Page = (props: Props) => {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="flex">
      <div className="1500px:w-[16%] w-1/5">
        <AdminSidebar />
      </div>
      <div className="w-[85%]">
        
        <ManageUsers />
      </div>
    </div>
  );
};

export default Page;
