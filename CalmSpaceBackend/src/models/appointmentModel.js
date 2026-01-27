import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Doctor",
            required: true,
        },

        doctorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Doctor",
            required: true,
        },


        appointmentDate: {
            type: Date,
            required: true,
        },

        status: {
            type: String,
            enum: ["booked", "completed", "cancelled"],
            default: "booked",
        },
    },
    { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);