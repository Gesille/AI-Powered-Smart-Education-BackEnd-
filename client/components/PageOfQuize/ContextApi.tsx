/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { faQuestion, IconDefinition } from '@fortawesome/free-solid-svg-icons';
import toast from 'react-hot-toast';
import { useGetQuizzesQuery } from '@/redux/features/quize/quizApi';

type User = {
  name: string;
  isLogged: boolean;
  experience: number;
};

type ContextType = {
  allQuizzes: any[];
  setAllQuizzes: React.Dispatch<React.SetStateAction<any[]>>;
  quizToStartObject: {
    selectQuizToStart: any;
    setSelectQuizToStart: React.Dispatch<React.SetStateAction<any>>;
  };
  userObject: {
    user: User;
    setUser: React.Dispatch<React.SetStateAction<User>>;
  };
  openBoxToggle: {
    openIconBox: boolean;
    setOpenIconBox: React.Dispatch<React.SetStateAction<boolean>>;
  };
  selectedIconObject: {
    selectedIcon: { faIcon: IconDefinition };
    setSelectedIcon: React.Dispatch<React.SetStateAction<{ faIcon: IconDefinition }>>;
  };
  dropDownToggleObject: {
    dropDownToggle: boolean;
    setDropDownToggle: React.Dispatch<React.SetStateAction<boolean>>;
  };
  threeDotsPositionsObject: {
    threeDotsPositions: { x: number; y: number };
    setThreeDotsPositions: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  };
  selectedQuizObject: {
    selectedQuiz: any;
    setSelectedQuiz: React.Dispatch<React.SetStateAction<any>>;
  };
  userXpObject: {
    userXP: number;
    setUserXP: React.Dispatch<React.SetStateAction<number>>;
  };
  isLoadingObject: {
    isLoading: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  };
};

const GlobalContext = createContext<ContextType | undefined>(undefined);

export function ContextProvider({ children }: { children: ReactNode }): JSX.Element {
  const [selectQuizToStart, setSelectQuizToStart] = useState<any>(null);
  const [user, setUser] = useState<User>({ name: '', isLogged: false, experience: 0 });
  const [openIconBox, setOpenIconBox] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState<any>(null);
  const [selectedIcon, setSelectedIcon] = useState<{ faIcon: IconDefinition }>({ faIcon: faQuestion });
  const [dropDownToggle, setDropDownToggle] = useState(false);
  const [threeDotsPositions, setThreeDotsPositions] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isLoading, setLoading] = useState(true);
  const [userXP, setUserXP] = useState(0);
  const [allQuizzes, setAllQuizzes] = useState<any[]>([]);  // تعريف setAllQuizzes هنا

  // استبدال دالة جلب الكويزات
  const { data: getQuizzes = [], error: quizzesError, isLoading: quizzesLoading } = useGetQuizzesQuery({});
  useEffect(() => {
    if (getQuizzes && getQuizzes.length > 0) {
     
      setAllQuizzes(getQuizzes);
      setLoading(false);  // التأكد من إيقاف حالة التحميل
    } else if (quizzesLoading) {
      console.log('Loading quizzes...');
    } else {
      console.log('No quizzes data received');
      setLoading(false);  // في حالة عدم وجود بيانات، نقوم بإيقاف التحميل
    }
  }, [getQuizzes, quizzesLoading]);
  
  
  
    
  
  
  


  useEffect(() => {
    setUser((prevUser) => ({
      ...prevUser,
      experience: userXP,
    }));
  }, [userXP]);

  useEffect(() => {
    if (selectedQuiz && selectedQuiz.icon) {
      setSelectedIcon({ faIcon: selectedQuiz.icon });
    } else {
      setSelectedIcon({ faIcon: faQuestion });
    }
  }, [selectedQuiz]);

  return (
    <GlobalContext.Provider
      value={{
        allQuizzes, // هنا تم استخدام القيمة المتغيرة allQuizzes
        setAllQuizzes, // هنا يتم تمرير setAllQuizzes بشكل صحيح
        quizToStartObject: { selectQuizToStart, setSelectQuizToStart },
        userObject: { user, setUser },
        openBoxToggle: { openIconBox, setOpenIconBox },
        selectedIconObject: { selectedIcon, setSelectedIcon },
        dropDownToggleObject: { dropDownToggle, setDropDownToggle },
        threeDotsPositionsObject: { threeDotsPositions, setThreeDotsPositions },
        selectedQuizObject: { selectedQuiz, setSelectedQuiz },
        userXpObject: { userXP, setUserXP },
        isLoadingObject: { isLoading, setLoading },
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}

export default function useGlobalContextProvider(): ContextType {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobalContextProvider must be used within a ContextProvider');
  }
  return context;
}
