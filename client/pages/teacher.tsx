/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
'use client'
import React from 'react';

// import AdminProtected from '../pages/hooks/adminProtected';
import DashboardHeroSection from '../components/Admin/DashboardHeroSection';
import TeacherSidebar from '@/components/Admin/sidebar/TeacherSidebar';
import TeacherProtected from './hooks/teacherProtected';
import RoleProtected from './hooks/roleProtected';

type Props = {}

const TeacherDashboard = (props: Props) => {
    return (
        <RoleProtected allowedRoles={['teacher']}>
            <TeacherProtected>
                <div className="flex h-screen"> {/* استخدام h-screen لملء الشاشة بالكامل */}
                    <div className="w-1/6 max-w-xs"> {/* تحديد عرض الشريط الجانبي */}
                        <TeacherSidebar />
                    </div>
                    <div className="flex-1"> {/* السماح لمحتوى الصفحة بالتكيف */}
                        <DashboardHeroSection isDashboard={true} />
                    </div>
                </div>
            </TeacherProtected>
        </RoleProtected>
    )
}

export default TeacherDashboard;