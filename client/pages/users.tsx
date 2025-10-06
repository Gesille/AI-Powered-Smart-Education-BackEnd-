'use client'

import DashboardHero from '@/components/Admin/DashboardHero'
import AdminSidebar from '@/components/Admin/sidebar/AdminSidebar'
import React from 'react'
import AllUsers from '@/components/Admin/Users/AllUsers'
const courses = () => {
  return (
    <div className="flex h-screen">
            <div className="1500px:w-[16%] w-1/5">
            <AdminSidebar />

            </div>
            <div className="w-[85%]">
                <DashboardHero />
                <AllUsers isTeam={false} />

            </div>

        </div>
  )
}

export default courses
