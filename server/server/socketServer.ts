import { Server as SocketIOServer } from "socket.io";
import http from "http";
import { addUser, isOffensiveContent, isOffensiveContentAI, sendNotificationToAdmins, sendNotificationToAll } from "./controllers/notification.controller";


export const initSocketServer = (server: http.Server) => {
  const io = new SocketIOServer(server);

  io.on("connection", (socket) => {
    console.log("A user connected");

    // استلام بيانات المستخدم عند الاتصال
    const userId = socket.handshake.query.userId as string;
    const role = socket.handshake.query.role as "admin" | "teacher" ;

    if (userId && role) {
      addUser(userId, socket.id, role);
    }

    // استماع لحدث الإشعار
    socket.on("notification", async (data) => {
      const { content, userId } = data;

      // 🔹 التحقق أولًا من الكلمات المحظورة ثم الذكاء الاصطناعي
      const isBadContent = isOffensiveContent(content) || (await isOffensiveContentAI(content));

      if (isBadContent) {
        sendNotificationToAdmins(io, {
          title: "🚨 محتوى مخالف",
          body: `المستخدم ${userId} أضاف محتوى مخالف: "${content}"`,
        });
      } else {
        sendNotificationToAll(io, {
          title: "📢 محتوى جديد",
          body: `المستخدم ${userId} أضاف منشورًا جديدًا`,
        });
      }
    });

    socket.on("disconnect", () => {
      console.log("A user disconnected");
      
    });
  });
};
