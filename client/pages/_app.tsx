/* eslint-disable @typescript-eslint/no-explicit-any */
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Providers } from "./Provider";
import socketIO from 'socket.io-client';
import { SessionProvider } from "next-auth/react";
import { Toaster } from "react-hot-toast";
import { useEffect, useState } from "react";
import { ContextProvider } from "@/components/PageOfQuize/ContextApi";

// التأكد من وجود عنوان الخادم في متغير البيئة
const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || ""; // تأكد من أنه مضبوط في .env
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });

export default function App({ Component, pageProps }: AppProps) {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // عند الاتصال بالخادم
    socketId.on("connect", () => {
      console.log("Connected to Socket Server");
      setIsConnected(true);
    });

    // عندما يتم قطع الاتصال بالخادم
    socketId.on("disconnect", () => {
      console.log("Disconnected from Socket Server");
      setIsConnected(false);
    });

    // الاستماع للأحداث من الخادم (مثل استقبال إشعارات)
    socketId.on("newNotification", (data: any) => {
      console.log("New Notification: ", data);
      // يمكنك هنا تنفيذ شيء عند استقبال إشعار
    });

    // تنظيف الاتصال عند فك التثبيت
    return () => {
      socketId.off("connect");
      socketId.off("disconnect");
      socketId.off("newNotification");
    };
  }, []);

  return (
  
    <Providers>
      <SessionProvider>
      <ContextProvider>
        <Component {...pageProps} />
        </ContextProvider>
        <Toaster />
        {isConnected ? <p>Connected to Socket Server</p> : <p>Connecting...</p>}
      </SessionProvider>
    </Providers>
   
  );
}
