'use client'

import DashboardHero from '@/components/Admin/DashboardHero'
import TeacherSidebar from '@/components/Admin/sidebar/TeacherSidebar'
import React from 'react'
import AllCourses from '@/components/Admin/Course/AllCourses'
const courses = () => {
  return (
    <div className="flex h-screen">
            <div className="1500px:w-[16%] w-1/5">
            <TeacherSidebar />

            </div>
            <div className="w-[85%]">
                <DashboardHero />
                <AllCourses />

            </div>

        </div>
  )
}

export default courses
