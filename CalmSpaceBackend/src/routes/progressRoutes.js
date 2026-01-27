import express from "express";

import {
    completeMeditation,
    getDailyProgress,
} from "../controllers/meditationProgressController.js";

const router = express.Router();

router.post("/complete", completeMeditation);
router.get("/daily", getDailyProgress);

export default router;