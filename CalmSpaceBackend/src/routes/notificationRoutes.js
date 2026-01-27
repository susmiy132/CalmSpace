import express from "express";

import { 
    getNotifications,
    markAsRead,
    deleteNotifcation,
} from "../controllers/notificationController.js";
// import { get } from "mongoose";

const router = express.Router();

router.get("/", getNotifications);            // Get all
router.patch("/:id/read", markAsRead);        // Mark as read
router.delete("/:id", deleteNotifcation);     // Delete

export default router;