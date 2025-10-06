/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import React, { useState } from "react";
import AdminSidebar from "../components/Admin/sidebar/AdminSidebar";
import EditeCourse from "@/components/Admin/Course/EditeCourse"
import DashboardHeader from "@/components/Admin/DashboardHeader";
import { useRouter } from 'next/router';
type Props = {

};

const Page = ({params}:any) => {
  const [open,setOpen] = useState(false);
  const router = useRouter();
  const { id } = router.query;
  return (
    <div className="flex">
      <div className="1500px:w-[16%] w-1/5">
        <AdminSidebar />
      </div>
      <div className="w-[85%]">
        <DashboardHeader open={open} setOpen={setOpen} />
        {/* <CreateCourse /> */}
        <EditeCourse id={id as string} />

      </div>
    </div>
  );
};

export default Page;
