import express from "express";
import {
  getMeditations,
  getMeditationById,
  createMeditation,
} from "../controllers/meditationController.js";

const router = express.Router();

router.get("/", getMeditations);
router.get("/:id", getMeditationById);
router.post("/", createMeditation); // Admin only (later you can add auth middleware)

export default router;
