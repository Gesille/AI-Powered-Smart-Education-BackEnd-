
import userAuth from './userAuth';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

interface ProtectedProps {
    children: React.ReactNode;
}

export default function Protected({children}: ProtectedProps ){
    const isAuthenticated = userAuth();
    const router = useRouter();


    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/'); // توجيه المستخدم إلى الصفحة الرئيسية
        }
    }, [isAuthenticated, router]);

    return isAuthenticated ? children : null; // إرجاع null حتى يتم التوجيه
}

   