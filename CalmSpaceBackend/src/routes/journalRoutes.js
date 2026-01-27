import express from "express";
import {
    createJournal,
    getJournals,
    getJournalById,
    deleteJournal,
} from "../controllers/journalController.js";

const router = express.Router();

router.post("/", createJournal);          // Save Journal
router.get("/", getJournals);             // All Journal
router.get("/:id", getJournalById);       // Single journal
router.delete("/:id", deleteJournal);     // Delete Journal

export default router;