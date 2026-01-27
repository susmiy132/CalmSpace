import mongoose from "mongoose";

const meditationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    type: {
      type: String,
      enum: ["audio", "video"],
      required: true,
    },
    mediaUrl: {
      type: String, // audio or video URL
      required: true,
    },
    duration: {
      type: Number, // in seconds or minutes
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Meditation", meditationSchema);
