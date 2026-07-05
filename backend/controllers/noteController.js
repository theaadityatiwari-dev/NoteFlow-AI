const Note = require("../models/Note");

// ===========================
// Create Note
// ===========================
const createNote = async (req, res) => {
  try {
    const { title, content, category, tags, color } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and Content are required",
      });
    }

    const note = await Note.create({
      title,
      content,
      category,
      tags,
      color,
      owner: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Note Created Successfully",
      note,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ===========================
// Get My Notes
// ===========================
const getMyNotes = async (req, res) => {

  try {

    const notes = await Note.find({
      owner: req.user._id,
      isTrashed: false,
    }).sort({
      isPinned: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      total: notes.length,
      notes,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};
// ===========================
// Update Note
// ===========================
const updateNote = async (req, res) => {
  try {
    console.log("ID :", req.params.id);
    console.log("User :", req.user);
    console.log("Body :", req.body);
    const note = await Note.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Note Updated Successfully",
      note: updatedNote,
    });

  } 
    catch (error) {

    console.log("================================");
    console.log(error);
    console.log("================================");

    res.status(500).json({
        success: false,
        message: error.message
    });

}
};
// ===========================
// Delete Note
// ===========================
const deleteNote = async (req, res) => {

  try {

    const note = await Note.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!note) {

      return res.status(404).json({
        success: false,
        message: "Note not found",
      });

    }

    await Note.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Note Deleted Successfully",
    });

  } catch (error) {

    console.log("================================");
    console.log(error);
    console.log("================================");

    res.status(500).json({
        success: false,
        message: error.message
    });

}

};
// ===========================
// Pin / Unpin Note
// ===========================
const togglePin = async (req, res) => {
  try {

    console.log("========== TOGGLE PIN ==========");
    console.log("Route Note ID :", req.params.id);
    console.log("Logged User ID :", req.user._id);

    const note = await Note.findById(req.params.id);

    console.log("Database Note :", note);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found in database",
      });
    }

    console.log("Owner ID :", note.owner.toString());

    if (note.owner.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    note.isPinned = !note.isPinned;

    await note.save();

    res.status(200).json({
      success: true,
      message: note.isPinned
        ? "Note Pinned Successfully"
        : "Note Unpinned Successfully",
      note,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// ===========================
// Archive / Unarchive Note
// ===========================
const toggleArchive = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    note.isArchived = !note.isArchived;
    await note.save();

    res.status(200).json({
      success: true,
      message: note.isArchived
        ? "Note Archived Successfully"
        : "Note Restored Successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===========================
// Toggle Trash Note
// ===========================
const toggleTrash = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }

    note.isTrashed = !note.isTrashed;
    if (note.isTrashed) note.isPinned = false;
    await note.save();

    res.status(200).json({
      success: true,
      message: note.isTrashed ? "Note Moved to Trash" : "Note Restored",
      note,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ===========================
// Get Archived Notes
// ===========================
const getArchivedNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      owner: req.user._id,
      isArchived: true,
      isTrashed: false,
    }).sort({ updatedAt: -1 });

    res.status(200).json({ success: true, total: notes.length, notes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ===========================
// Get Trashed Notes
// ===========================
const getTrashedNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      owner: req.user._id,
      isTrashed: true,
    }).sort({ updatedAt: -1 });

    res.status(200).json({ success: true, total: notes.length, notes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createNote,
  getMyNotes,
  updateNote,
  deleteNote,
  togglePin,
  toggleArchive,
  toggleTrash,
  getArchivedNotes,
  getTrashedNotes,
};