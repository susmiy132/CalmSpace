import Journal from "../models/journalModel.js";

// Create Journal (Save - page)
export const createJournal = async (req, res) => {
    try {
        const { userId, title, content, mood, emotions, tags } = req.body;

        if(!userId || !title || !content) {
            return res.status(400).json({ message: "Required fields missing" });

        }

        const today = new Date(). toISOString().split("T"[0]);

        const journal = await Journal.create({
            userId,
            title,
            content,
            mood,
            emotions,
            tags,
            date: today, 
        });

        res.status(201).json({
            message: "Journal saved successfully", 
            journal
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//  Get All Journals (List page)
export const getJournals = async (req, res) => {
    const {userId} = req.query;
    const journals = (await Journal.find({ userId })).toSorted({ createdAt: -1 });
    res.json(journals);
};

// Get Single Journal Detail Page
export const getJournalById = async (req, res) => {
    const journal = await Journal.findById(req.params.id);
    res.json(journal);
};

// Delete Journal
export const deleteJournal = async (req, res) => {
    await Journal.findByIdAndDelete(req.params.id);
    res.json({ message: "Journal Deleted" });
};