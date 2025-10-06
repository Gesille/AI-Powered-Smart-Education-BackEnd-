import NotificationModel from "../models/notification.Model";
import { NextFunction, Response, Request } from "express";
import { CatchAsyncError } from "../middleware/catchAsyncError";
import ErrorHandler from "../utils/ErrorHandler";
import cron from 'node-cron';
import { Server as SocketIOServer } from "socket.io";
import axios from "axios";
//get all notification -- only admin
export const getNotifications = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const notifications = await NotificationModel.find().sort({
        createAt: -1,
      });

      res.status(201).json({
        success: true,
        notifications,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 500));
    }
  }
);

//update notification status === only admin
export const updateNotifiction = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const notification = await NotificationModel.findById(req.params.id);
      if (!notification) {
        return next(new ErrorHandler("Notification not found", 404));
      } else {
        notification.status
          ? (notification.status = "read")
          : notification?.status;
      }

      await notification.save();

      const notifications = await NotificationModel.find().sort({
        createAt: -1,
      });

      res.status(201).json({
        success: true,
        notifications,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 500));
    }
  }
);

//delete notification --- only admin
//cron Syntax(second{optional},minute,hour,day of month , month, day of week)
cron.schedule("0 0 0 * * *", async() =>{
    //(day,hours,minute, second,milesecond)
    const thirdDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    await NotificationModel.deleteMany({status:"read",createdAt: {$lt: thirdDaysAgo}});
    console.log('Deleted read notification')
})


interface User {
  socketId: string;
  role: "admin" | "teacher";
}

const users: Record<string, User> = {};


// التحقق من المحتوى المخالف باستخدام قائمة محظورة
export function isOffensiveContent(content: string): boolean {
  const forbiddenWords = ["كلمة_مخالفة", "محتوى_مسيء", "Spam"];
  return forbiddenWords.some((word) => content.includes(word));
}

// التحقق من المحتوى باستخدام Hugging Face API
export async function isOffensiveContentAI(content: string): Promise<boolean> {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/unitary/toxic-bert",
      { inputs: content },
     
    );
    const results = response.data[0];
    const toxicityScore = results.find((r: any) => r.label === "toxic")?.score || 0;
    return toxicityScore > 0.7;
  } catch (error) {
    console.error("Error analyzing content:", error);
    return false;
  }
}

// إرسال إشعار للأدمن فقط
export function sendNotificationToAdmins(io: SocketIOServer, message: any) {
  Object.keys(users).forEach((userId) => {
    if (users[userId].role === "admin") {
      io.to(users[userId].socketId).emit("admin_notification", message);
    }
  });
}

// إرسال إشعار للجميع
export function sendNotificationToAll(io: SocketIOServer, message: any) {
  io.emit("newNotification", message);
}

// إضافة مستخدم متصل
export function addUser(userId: string, socketId: string, role: "admin" | "teacher" ) {
  users[userId] = { socketId, role };
}



// استقبال إشعارات جديدة
export const handleNewNotification = CatchAsyncError(async (req: Request, res: Response, next: NextFunction) => {
  const { content, userId, role } = req.body;
  const io: SocketIOServer = req.app.get("io");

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

  await NotificationModel.create({ userId, content, status: "unread" });

  res.status(201).json({ success: true, message: "Notification sent successfully" });
});