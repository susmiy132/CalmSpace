import Meditation from "../models/meditationModel.js";

// Get All Meditations
export const getMeditations = async (req, res) => {
  try {
    const meditations = await Meditation.find();
    res.json(meditations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Single Meditation (Detail Page)
export const getMeditationById = async (req, res) => {
  try {
    const meditation = await Meditation.findById(req.params.id);
    if (!meditation) {
      return res.status(404).json({ error: "Meditation not found" });
    }
    res.json(meditation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create Meditation (Admin)
export const createMeditation = async (req, res) => {
  try {
    const meditation = await Meditation.create(req.body);
    res.status(201).json(meditation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
