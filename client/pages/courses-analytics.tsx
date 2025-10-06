/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
'use client'
import DashboardHero from "@/components/Admin/DashboardHero"
import React from "react"
import AdminSidebar from '../components/Admin/sidebar/AdminSidebar';
import CourseAnalytics from "../components/Admin/Analytics/CourseAnalytics";

type Props = {}

const Page = (props:Props) => {
    return(
        <div className="flex h-screen">
            <div className="1500px:w-[16%] w-1/5">
            <AdminSidebar />

            </div>
            <div className="w-[85%]">
                <DashboardHero />
                <CourseAnalytics />

            </div>
            
        </div>

    )
}

export default Page;