/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

import useGlobalContextProvider from '../../ContextApi';
import { useDeleteQuizMutation } from '@/redux/features/quize/quizApi';

// Types for menu items
interface MenuItem {
  name: string;
  icon: any; // FontAwesomeIcon type
}

function DropDown() {
  const {
    dropDownToggleObject,
    threeDotsPositionsObject,
    selectedQuizObject,
    allQuizzes,
    setAllQuizzes,
  } = useGlobalContextProvider();

  const { dropDownToggle, setDropDownToggle } = dropDownToggleObject;
  const { threeDotsPositions } = threeDotsPositionsObject;
  const { selectedQuiz, setSelectedQuiz } = selectedQuizObject;

  const [isDialogOpened, setIsDialogOpened] = useState(false);
  const dropDownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const [deleteQuiz] = useDeleteQuizMutation();

  const menuItems: MenuItem[] = [
    { name: 'Modify', icon: faPencil },
    { name: 'Delete', icon: faTrash },
  ];

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropDownRef.current &&
        !dropDownRef.current.contains(event.target as Node)
      ) {
        if (!isDialogOpened) {
          setSelectedQuiz(null);
        }
        setDropDownToggle(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);

    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [dropDownToggle, isDialogOpened, setDropDownToggle, setSelectedQuiz]);

  async function deleteTheQuiz() {
    if (!selectedQuiz) return;

    try {
      await deleteQuiz(selectedQuiz._id).unwrap();
      const updatedAllQuizzes = allQuizzes.filter(
        (quiz: { _id: string }) => quiz._id !== selectedQuiz._id,
      );
      setAllQuizzes(updatedAllQuizzes);
      toast.success('The Quiz has been deleted successfully.');
    } catch (error:any) {
      toast.error('Error while deleting the quiz.');
    } finally {
      setIsDialogOpened(false);
      setSelectedQuiz(null);
    }
  }

  function handleClickedItem(menuItem: MenuItem) {
    if (menuItem.name === 'Modify') {
      router.push('/quiz-build');
    }

    if (menuItem.name === 'Delete') {
      setIsDialogOpened(true);
      toast(
        (t) => (
          <div className="flex flex-col gap-4">
            <div>
              Do you really want to delete ({selectedQuiz?.quizTitle}) Quiz?
            </div>
            <div className="w-full flex gap-3 justify-center">
              <button
                onClick={() => {
                  deleteTheQuiz();
                  toast.dismiss(t.id);
                }}
                className="bg-indigo-600 text-white p-1 w-[100px] rounded-md"
              >
                Yes
              </button>
              <button
                className="bg-white text-lime-500 p-1 w-[100px] border border-green-700
                  rounded-md hover:text-white hover:bg-indigo-600"
                onClick={() => toast.dismiss(t.id)}
              >
                No
              </button>
            </div>
          </div>
        ),
        {
          duration: 10000,
          id: 'deleteQuiz',
        },
      );
    }

    setDropDownToggle(false);
  }

  return (
    <div
      style={{ left: threeDotsPositions.x, top: threeDotsPositions.y }}
      ref={dropDownRef}
      className={`p-4 w-32 fixed z-50 shadow-md flex rounded-lg flex-col gap-3 bg-white 
      poppins poppins-light text-[13px] ${
        dropDownToggle ? 'visible' : 'invisible'
      }`}
    >
      {menuItems.map((menuItem, index) => (
        <div
          onClick={() => handleClickedItem(menuItem)}
          key={index}
          className="flex gap-2 items-center border text-lime-500 border-gray-200 rounded-md p-3 
            select-none cursor-pointer hover:text-white hover:bg-indigo-600"
        >
          <FontAwesomeIcon className="size-4" icon={menuItem.icon} />
          <div>{menuItem.name}</div>
        </div>
      ))}
    </div>
  );
}

export default DropDown;
