/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useSelector } from "react-redux";

interface ProtectedProps {
    children: React.ReactNode;
}

export default function AdminProtected({ children }: ProtectedProps) {
    const { user } = useSelector((state: any) => state.auth);
    const router = useRouter();
    let isAdmin = false;

    useEffect(() => {
        if (user) {
            isAdmin = user?.role === "admin";
            if (!isAdmin) {
                router.push('/'); // توجيه المستخدم إلى الصفحة الرئيسية
            }
        }
    }, [user, router]);

    return isAdmin ? children : null; // إرجاع null حتى يتم التوجيه
}
