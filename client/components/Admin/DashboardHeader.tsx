/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useGetAllNotificationsQuery, useUpdateNotificationStatusMutation } from "@/redux/features/notification/notificationApi";
import React, { FC, useEffect, useState } from "react";
import { IoMdNotificationsOutline } from "react-icons/io";
import socketIO from 'socket.io-client';
import { format } from "timeago.js";

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || ""; 
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });

type Props = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};
const DashboardHeader: FC<Props> = ({ open, setOpen }) => {
  const { data, refetch } = useGetAllNotificationsQuery(undefined, {
    refetchOnMountOrArgChange: true
  });

  const [updateNotificationStatus, { isSuccess }] = useUpdateNotificationStatusMutation();
  const [notifications, setNotifications] = useState<any>([]);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const audioElement = new Audio("https://res.cloudinary.com/dbjwhpzil/video/upload/v1731571013/zapsplat_multimedia_alert_glassy_mallet_001_26395_ew5rvo.mp3");
      setAudio(audioElement);
    }
  }, []);

  const playerNotificationSound = () => {
    if (audio) {
      audio.play();
    }
  }

  useEffect(() => {
    if (data) {
      setNotifications(
        data.notifications.filter((item: any) => item.status === "unread")
      );
    }
    if (isSuccess) {
      refetch();
    }
  }, [data, isSuccess, refetch]);

  useEffect(() => {
    socketId.on("newNotification", (data) => {
      console.log("Received new notification:", data);
      refetch();
      playerNotificationSound();
      // تحقق مما إذا كان `setOpen` هو دالة قبل استخدامها
      if (typeof setOpen === "function") {
        setOpen(true);
      } else {
        console.error("setOpen is not a function");
      }
    });
  
    // تنظيف الاتصال عند إلغاء تركيب المكون
    return () => {
      socketId.off("newNotification");
    };
  }, [refetch, playerNotificationSound, setOpen]);

  const handleNotificationStatusChange = async (id: string) => {
    await updateNotificationStatus(id);
  }

  return (
    <div className="w-full flex items-center justify-end p-6 fixed top-5 right-0">
      <div
        className="relative cursor-pointer m-2"
        onClick={() => setOpen(!open)}
      >
        <IoMdNotificationsOutline className="text-2xl cursor-pointer text-fuchsia-900" />
        <span className="absolute -top-2 -right-2 bg-[#2ab9c6] rounded-full w-[20px] h-[20px] text-[12px] flex items-center justify-center text-black">
          {notifications && notifications.length}
        </span>
      </div>
      {open && (
        <div className="w-[350px] h-[60vh] bg-[#3eacaf] shadow-xl absolute top-16 z-10 rounded">
          <h5 className="text-center text-[20px] font-serif text-black p-3">
            Notifications
          </h5>
          {notifications && notifications.map((item: any, index: number) => (
            <div className="bg-[#6ff0c7a1] font-serif border-b border-b-[#230d0d47]" key={index}>
              <div className="w-full flex items-center justify-between p-2">
                <p className="text-black">{item.title}</p>
                <p className="text-black cursor-pointer" onClick={() => handleNotificationStatusChange(item._id)}>
                  Make as read
                </p>
              </div>
              <p className="px-2 text-black">
                {item.message}
              </p>
              <p className="p-2 text-black text-[14px]">
                {format(item.createdAt)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardHeader;
