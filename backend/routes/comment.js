const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");

/* =========================
   ADD COMMENT
========================= */
router.post("/", async (req, res) => {
  try {
    const { ticketId, user, text } = req.body;

    if (!ticketId || !user || !text) {
      return res.status(400).json({
        message: "ticketId, user and text are required",
      });
    }

    const comment = await Comment.create({
      ticketId,
      user,
      text,
    });

    res.status(201).json({
      message: "Comment added successfully",
      comment,
    });
  } catch (error) {
    console.error("ADD COMMENT ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   GET COMMENTS BY TICKET
========================= */
router.get("/:ticketId", async (req, res) => {
  try {
    const comments = await Comment.find({
      ticketId: req.params.ticketId,
    }).sort({ createdAt: 1 });

    res.status(200).json(comments);
  } catch (error) {
    console.error("GET COMMENTS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   DELETE COMMENT
========================= */
router.delete("/:id", async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("DELETE COMMENT ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
