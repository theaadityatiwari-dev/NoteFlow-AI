const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  createNote,
  getMyNotes,
  updateNote,
  deleteNote,
  togglePin,
  toggleArchive,
  toggleTrash,
  getArchivedNotes,
  getTrashedNotes,
} = require("../controllers/noteController");

router.post("/", protect, createNote);
router.get("/", protect, getMyNotes);
router.get("/archived", protect, getArchivedNotes);
router.get("/trashed", protect, getTrashedNotes);
router.put("/:id", protect, updateNote);
router.delete("/:id", protect, deleteNote);
router.patch("/:id/pin", protect, togglePin);
router.patch("/:id/archive", protect, toggleArchive);
router.patch("/:id/trash", protect, toggleTrash);

module.exports = router;