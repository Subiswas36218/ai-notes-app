import { getAllNotes, addNote, removeNote } from "../models/noteModel.js";
import { generateSummary } from "../services/openaiService.js";

export const getNotes = (req, res) => {
  res.json(getAllNotes());
};

export const createNote = (req, res) => {
  const { text } = req.body;
  const note = addNote(text);
  res.json(note);
};

export const deleteNote = (req, res) => {
  removeNote(req.params.id);
  res.json({ message: "Deleted" });
};

export const summarizeNote = async (req, res) => {
  try {
    const { text } = req.body;
    const summary = await generateSummary(text);
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ error: "AI failed" });
  }
};