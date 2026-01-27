import mongoose from "mongoose";

const journalSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            // type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        title: {
            type: String,
            required: true,
        },

        content: {
            type: String,
            required: true,
        },

        mood: {
            type: String,
            enum: ["happy", "sad", "calm", "anxious", "angry", "neutral"],
        },

        emotions: {
            type:[String],
        },

        tags: {
            type: [String],           
        },

        date: {
            type: Date,     // YYYY-MM-DD
            default: Date.now,
            required: true,
        },
    },
    { timestamps: true }
);

export default  mongoose.model("Journal", journalSchema);