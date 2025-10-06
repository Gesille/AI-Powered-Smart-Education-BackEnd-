import express from 'express';
import { authorizeRoles, isAuthenticated } from '../middleware/auth';
import { getNotifications, handleNewNotification, updateNotifiction } from '../controllers/notification.controller';

const notificationRoute = express.Router();

notificationRoute.get("/get-all-notification",isAuthenticated,authorizeRoles("admin","teacher"),getNotifications);

notificationRoute.put("/update-notification/:id",isAuthenticated,authorizeRoles("admin","teacher"),updateNotifiction)

notificationRoute.post("/handleNewNotification",isAuthenticated, handleNewNotification);
export default notificationRoute;