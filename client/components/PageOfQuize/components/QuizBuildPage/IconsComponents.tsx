/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClose, IconDefinition } from '@fortawesome/free-solid-svg-icons';
import useGlobalContextProvider from '../../ContextApi';
import { iconsData } from '../../iconsData';
import convertFromFaToText from '../convertFromFaToText';

// تحديد نوع الأيقونة بشكل دقيق
interface Icon {
  faIcon: IconDefinition; // استخدام IconDefinition من مكتبة FontAwesome
  isSelected: boolean;
}

// تحديد نوع خاصية selectedIcon بشكل دقيق
interface SelectedIcon {
  faIcon: IconDefinition;
}

function IconsComponents() {
  const [allIcons, setAllIcons] = useState<Icon[]>(iconsData);
  const { openBoxToggle, selectedIconObject } = useGlobalContextProvider();
  const { openIconBox, setOpenIconBox } = openBoxToggle;
  const { selectedIcon, setSelectedIcon } = selectedIconObject;


  const handleClickedIcon = (iconIndex: number): void => {
    const updatedIcons = allIcons.map((icon, i) => {
        if (i === iconIndex) {
            setSelectedIcon((prevState: any) => {
                const newIcon = { ...prevState, faIcon: icon.faIcon };
                console.log('Selected Icon:', newIcon); // التحقق هنا
                return newIcon;
            });
            return { ...icon, isSelected: true };
        }
        return { ...icon, isSelected: false };
    });
    setAllIcons(updatedIcons);
};
const saveSelectedIcon = () => {
  const iconToSave = convertFromFaToText(selectedIcon.faIcon); // تحويل الأيقونة إلى نص
  // قم بحفظ iconToSave في قاعدة البيانات
  console.log("Saving icon:", iconToSave);
  // يمكنك استخدام دالة API هنا لإرسال البيانات إلى الخادم
};
  
  
  return (
    <div
      className={`w-full flex absolute justify-center items-center top-50 ${openIconBox ? 'visible' : 'invisible'}`}
    >
      <div className="relative z-50 w-[570px] p-4 rounded-md bg-white border border-blue-700 flex flex-col gap-6 shadow-md">
        <FontAwesomeIcon
          height={20}
          width={20}
          className="absolute top-8 right-4 text-gray-300 cursor-pointer"
          icon={faClose}
          onClick={() => {
            setOpenIconBox(false);
          }}
        />
        <span className="font-bold text-lg text-blue-700 bg-white mt-3">
          Choose Your Icon
        </span>
        <div className="border border-gray-200 p-5 flex flex-wrap gap-4 items-center rounded-md">
          {allIcons.map((icon, iconIndex) => (
            <FontAwesomeIcon
              key={iconIndex}
              className={`border p-2 border-gray-300 rounded-md text-xl cursor-pointer
                hover:text-blue-700 hover:border-blue-700 ${
                  icon.isSelected
                    ? 'text-blue-700 border-blue-700'
                    : 'text-black border-gray-300'
                }`}
              height={50}
              width={50}
              icon={icon.faIcon}
              onClick={() => {
                handleClickedIcon(iconIndex);
              }}
            />
          ))}
        </div>
        <div className="flex my-2 justify-end">
          <button
            onClick={() => {
              saveSelectedIcon();
              setOpenIconBox(false);
            }}
            className="bg-purple-600 select-none hover:bg-purple-800 p-2 rounded-md text-white text-[13px] px-8"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default IconsComponents;
