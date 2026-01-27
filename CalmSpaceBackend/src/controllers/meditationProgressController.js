import MeditationProgress from "../models/meditationProgressModel.js";

// Save Completed Meditation
export const completeMeditation = async (req, res) => {
    const {userId, meditationId} = req.body;

    const today = new Date().toISOString().split("T")[0];

    const progress = await MeditationProgress.create({
        userId,
        meditationId,
        completed: true,
        completedAt: new Date(),
        date: today,
    });

    res.json({
        message: "You completed your meditation", progress,
    });
};

// Daily Progress (For progress Bar)
export const getDailyProgress = async (req, res) => {
    const { userId, date} = req.query;

    const completed = await MeditationProgress.countDocuments({
        userId,
        date,
        completed: true,
    });

    const total = 3;     // Example: 3 meditations/day

    res.json({
        completed,
        total,
        percentage: Math.round((completed / total) * 100),
    });
};
