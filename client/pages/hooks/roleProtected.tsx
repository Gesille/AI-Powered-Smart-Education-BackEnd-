/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useSelector } from "react-redux";

interface ProtectedProps {
    allowedRoles: string[]; // الأدوار المسموح بها
    children: React.ReactNode;
}

export default function RoleProtected({ allowedRoles, children }: ProtectedProps) {
    const { user } = useSelector((state: any) => state.auth);
    const router = useRouter();

    useEffect(() => {
        if (!user || !allowedRoles.includes(user.role)) {
            router.push('/unauthorized'); // توجيه المستخدم لصفحة غير مصرح بها
        }
    }, [user, router, allowedRoles]);

    return user && allowedRoles.includes(user.role) ? <>{children}</> : null;
}
