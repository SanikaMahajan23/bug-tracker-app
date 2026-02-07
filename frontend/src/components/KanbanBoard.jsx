import { useEffect, useState } from "react";
import axios from "axios";
import TicketModal from "./TicketModal";

const TICKET_API = "http://localhost:5002/api/tickets";
const PROJECT_API = "http://localhost:5002/api/projects";

const columns = [
  { name: "To Do", color: "bg-blue-100", border: "border-blue-500" },
  { name: "In Progress", color: "bg-yellow-100", border: "border-yellow-500" },
  { name: "Done", color: "bg-green-100", border: "border-green-500" }
];

const priorityColors = {
  Low: "bg-green-200 text-green-800",
  Medium: "bg-yellow-200 text-yellow-800",
  High: "bg-red-200 text-red-800"
};

function KanbanBoard() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [tickets, setTickets] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [draggedTicket, setDraggedTicket] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState(null);

  /* ======================
     FETCH PROJECTS
  ====================== */
  useEffect(() => {
    axios.get(PROJECT_API).then((res) => {
      setProjects(res.data);
      if (res.data.length > 0) {
        setSelectedProject(res.data[0]._id);
      }
    });
  }, []);

  /* ======================
     FETCH TICKETS
  ====================== */
  const fetchTickets = async () => {
    if (!selectedProject) return;
    const res = await axios.get(
      `${TICKET_API}/project/${selectedProject}`
    );
    setTickets(res.data);
  };

  useEffect(() => {
    fetchTickets();
  }, [selectedProject]);

  /* ======================
     ADD TICKET
  ====================== */
  const addTicket = async () => {
    if (!title.trim()) {
      alert("Enter ticket title");
      return;
    }

    await axios.post(TICKET_API, {
      title,
      priority,
      projectId: selectedProject
    });

    setTitle("");
    setPriority("Medium");
    fetchTickets();
  };

  /* ======================
     DELETE TICKET
  ====================== */
  const deleteTicket = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?"
    );
    if (!confirmDelete) return;

    await axios.delete(`${TICKET_API}/${id}`);
    fetchTickets();
  };

  /* ======================
     DRAG & DROP
  ====================== */
  const onDragStart = (ticket) => {
    setDraggedTicket(ticket);
  };

  const onDrop = async (status) => {
    if (!draggedTicket) return;

    await axios.put(`${TICKET_API}/${draggedTicket._id}`, { status });
    setDraggedTicket(null);
    fetchTickets();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      {/* HEADER */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-800">
            🐞 Bug Tracker
          </h1>
          <p className="text-gray-600">
            Track, manage and resolve bugs efficiently
          </p>
        </div>

        <select
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow bg-white"
        >
          {projects.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {/* ADD TICKET */}
      <div className="bg-white rounded-xl shadow-lg p-5 mb-8 flex gap-4">
        <input
          className="border rounded-lg p-3 w-1/2"
          placeholder="✨ New bug title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="border rounded-lg p-3"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button
          onClick={addTicket}
          className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-6 rounded-lg font-semibold"
        >
          ➕ Add Ticket
        </button>
      </div>

      {/* KANBAN */}
      <div className="grid grid-cols-3 gap-6">
        {columns.map((col) => (
          <div
            key={col.name}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(col.name)}
            className={`rounded-xl p-4 border-t-4 ${col.border} ${col.color}`}
          >
            <h2 className="font-bold text-lg mb-4">{col.name}</h2>

            {tickets.filter((t) => t.status === col.name).length === 0 && (
              <p className="text-sm text-gray-500 italic">
                No tickets here
              </p>
            )}

            {tickets
              .filter((t) => t.status === col.name)
              .map((ticket) => (
                <div
                  key={ticket._id}
                  draggable
                  onDragStart={() => onDragStart(ticket)}
                  className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 mb-3 cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <h3
                      onClick={() => setSelectedTicket(ticket)}
                      className="font-semibold mb-1"
                    >
                      {ticket.title}
                    </h3>

                    <button
                      onClick={() => deleteTicket(ticket._id)}
                      className="text-red-500 hover:text-red-700 font-bold"
                      title="Delete ticket"
                    >
                      ✖
                    </button>
                  </div>

                  <span
                    className={`text-xs px-2 py-1 rounded-full ${priorityColors[ticket.priority]}`}
                  >
                    {ticket.priority}
                  </span>
                </div>
              ))}
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedTicket && (
        <TicketModal
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
          refresh={fetchTickets}
        />
      )}
    </div>
  );
}

export default KanbanBoard;
