/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useSelector } from "react-redux";

interface ProtectedProps {
    children: React.ReactNode;
}

export default function TeacherProtected({ children }: ProtectedProps) {
    const { user } = useSelector((state: any) => state.auth);
    const router = useRouter();

    useEffect(() => {
        if (user && user?.role !== "teacher") {
            router.push('/unauthorized'); // توجيه المستخدم لصفحة غير مصرح بها
        }
    }, [user, router]);

    return user?.role === "teacher" ? <>{children}</> : null;
}
