import Notification from "../models/notificationModel.js";

// Get Usr Notifications
export const getNotifications = async (req, res) => {
    try{
        const { userId } = req.query;

        if(!userId) {
            return res.status(400).json({ message: "userId is required" });
        }

        const notifications = await Notification.find({ userId }).sort({
            createAt: -1,
        });

        res.json(notifications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Mark as Read
export const markAsRead = async (req, res) => {
    try{
        const { id } = req.params;

        await Notification.findByIdAndUpdate(id, {isRead: true});

        res.json({ message: "Notification marked as read" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete Notification
export const deleteNotifcation = async (req, res) => {
    try {
        const { id } = req.params;

        await Notification.findByIdAndDelete(id);

        res.json({ message: "Notification deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};