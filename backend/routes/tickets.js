const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");

/* =========================
   CREATE TICKET
========================= */
router.post("/", async (req, res) => {
  try {
    const { title, description, projectId, priority } = req.body;

    if (!title || !projectId) {
      return res.status(400).json({
        success: false,
        message: "Title and projectId are required",
      });
    }

    const ticket = await Ticket.create({
      title,
      description,
      projectId,
      priority: priority || "Medium",
      status: "To Do", // ✅ IMPORTANT for Kanban
    });

    res.status(201).json(ticket);
  } catch (error) {
    console.error("CREATE TICKET ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create ticket",
    });
  }
});

/* =========================
   GET ALL TICKETS
========================= */
router.get("/", async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.status(200).json(tickets);
  } catch (error) {
    console.error("GET TICKETS ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch tickets",
    });
  }
});

/* =========================
   GET TICKETS BY PROJECT (KANBAN)
========================= */
router.get("/project/:projectId", async (req, res) => {
  try {
    const tickets = await Ticket.find({
      projectId: req.params.projectId,
    }).sort({ createdAt: -1 });

    res.status(200).json(tickets);
  } catch (error) {
    console.error("GET PROJECT TICKETS ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch project tickets",
    });
  }
});

/* =========================
   UPDATE TICKET STATUS (KANBAN DRAG)
========================= */
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.status(200).json(ticket);
  } catch (error) {
    console.error("UPDATE STATUS ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update ticket status",
    });
  }
});
/* =========================
   DELETE TICKET
========================= */
router.delete("/:id", async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Ticket deleted successfully"
    });
  } catch (error) {
    console.error("DELETE TICKET ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete ticket"
    });
  }
});

module.exports = router;
