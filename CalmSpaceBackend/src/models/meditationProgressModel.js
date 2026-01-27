import mongoose from "mongoose";

const meditationProgressSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        meditationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Meditaion",
            required: true,
        },

        completedAt: {
            type: Date,
        },

        date: {
            type: String,     // YYYY-MM-DD
            required: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model(
    "MeditationProgress", meditationProgressSchema
);