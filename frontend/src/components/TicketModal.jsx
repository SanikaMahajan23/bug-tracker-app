import axios from "axios";

const TICKET_API = "http://localhost:5002/api/tickets";

function TicketModal({ ticket, onClose, refresh }) {
  if (!ticket) return null;

  const updateTicket = async (field, value) => {
    await axios.put(`${TICKET_API}/${ticket._id}`, {
      [field]: value
    });
    refresh();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-slate-800 w-[450px] rounded-xl shadow-xl p-6">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold dark:text-white">
            Ticket Details
          </h2>
          <button
            onClick={onClose}
            className="text-xl dark:text-white"
          >
            ✖
          </button>
        </div>

        {/* TITLE */}
        <p className="font-semibold dark:text-white mb-2">
          {ticket.title}
        </p>

        {/* STATUS */}
        <label className="block text-sm mb-1 dark:text-gray-300">
          Status
        </label>
        <select
          className="w-full border rounded p-2 mb-4 dark:bg-slate-700 dark:text-white"
          value={ticket.status}
          onChange={(e) =>
            updateTicket("status", e.target.value)
          }
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        {/* PRIORITY */}
        <label className="block text-sm mb-1 dark:text-gray-300">
          Priority
        </label>
        <select
          className="w-full border rounded p-2 mb-6 dark:bg-slate-700 dark:text-white"
          value={ticket.priority}
          onChange={(e) =>
            updateTicket("priority", e.target.value)
          }
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button
          onClick={onClose}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default TicketModal;
