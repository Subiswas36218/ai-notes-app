import express from "express";
import {
  getNotes,
  createNote,
  deleteNote,
  summarizeNote
} from "../controllers/noteController.js";

const router = express.Router();

router.get("/notes", getNotes);
router.post("/notes", createNote);
router.delete("/notes/:id", deleteNote);
router.post("/summarize", summarizeNote);

export default router;