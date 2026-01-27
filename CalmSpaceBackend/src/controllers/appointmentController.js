import Appointment from "../models/appointmentModel.js";
import Notification from "../models/notificationModel.js";

// Book Appointment
export const bookAppointment = async (req, res) => {
    try {
        const { userId, doctorId, appointmentDate } = req.body;

        if(!userId || !doctorId || !appointmentDate) {
            return res.status(400).json({ message: "All fields are required" });

        }

        const appointment = await Appointment.create({
            userId,
            doctorId,
            appointmentDate,
        });

        // Create Notification
        await Notification.create({
            userId,
            title: "Doctor Appointment Booked",
            message: "Your doctor appointment has been successfully booked.",
        });

        res.status(201).json({
            message: "Apppointment booked successfully", appointment,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};