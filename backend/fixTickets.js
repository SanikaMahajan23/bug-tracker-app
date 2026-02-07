const mongoose = require("mongoose");
require("dotenv").config();
const Ticket = require("./models/Ticket");

async function fixTickets() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    const tickets = await Ticket.find();

    for (let ticket of tickets) {
      let updated = false;

      // Fix project -> projectId
      if (!ticket.projectId && ticket.project) {
        ticket.projectId = ticket.project;
        ticket.project = undefined;
        updated = true;
      }

      // Fix missing status
      if (!ticket.status) {
        ticket.status = "To Do";
        updated = true;
      }

      // Fix missing priority
      if (!ticket.priority) {
        ticket.priority = "Medium";
        updated = true;
      }

      if (updated) {
        await ticket.save();
        console.log(`🛠 Fixed ticket: ${ticket.title}`);
      }
    }

    console.log("🎉 All tickets fixed successfully");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error fixing tickets:", error);
    process.exit(1);
  }
}

fixTickets();
