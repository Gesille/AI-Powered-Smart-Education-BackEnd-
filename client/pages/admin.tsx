/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
'use client'
import React from 'react';

// import AdminProtected from '../pages/hooks/adminProtected';
import DashboardHero from '../components/Admin/DashboardHero';
import AdminSidebar from '@/components/Admin/sidebar/AdminSidebar';
import AdminProtected from './hooks/adminProtected';
import RoleProtected from './hooks/roleProtected';

 type Props={}

 const admin = (props:Props) => {
    return(
        <RoleProtected allowedRoles={['admin']}>
      
        <div className="flex h-[200vh]">
            <div className="1500px:w-[16%] w-1/5">
            <AdminSidebar />

            </div>
            <div className="w-[85%]">
                <DashboardHero isDashboard={true}/>

            </div>

        </div>
       
        </RoleProtected>
    )
 }

 export default admin