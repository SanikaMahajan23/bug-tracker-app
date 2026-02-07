import { useEffect, useState } from "react";
import axios from "axios";

const TICKET_API = "http://localhost:5002/api/tickets";
const PROJECT_API = "http://localhost:5002/api/projects";
const COMMENT_API = "http://localhost:5002/api/comments";

const columns = ["To Do", "In Progress", "Done"];

function KanbanBoard() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [tickets, setTickets] = useState([]);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  const [draggedTicket, setDraggedTicket] = useState(null);

  // 🔹 Comments state
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");

  /* ======================
     FETCH PROJECTS
  ====================== */
  const fetchProjects = async () => {
    const res = await axios.get(PROJECT_API);
    setProjects(res.data);
    if (res.data.length > 0) {
      setSelectedProject(res.data[0]._id);
    }
  };

  /* ======================
     FETCH TICKETS
  ====================== */
  const fetchTickets = async (projectId) => {
    if (!projectId) return;
    const res = await axios.get(`${TICKET_API}/project/${projectId}`);
    setTickets(res.data);
  };

  /* ======================
     FETCH COMMENTS
  ====================== */
  const fetchComments = async (ticketId) => {
    const res = await axios.get(`${COMMENT_API}/${ticketId}`);
    setComments(res.data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    fetchTickets(selectedProject);
  }, [selectedProject]);

  /* ======================
     ADD TICKET
  ====================== */
  const addTicket = async () => {
    if (!title || !selectedProject) return alert("Title required");

    await axios.post(TICKET_API, {
      title,
      priority,
      projectId: selectedProject,
    });

    setTitle("");
    fetchTickets(selectedProject);
  };

  /* ======================
     ADD COMMENT
  ====================== */
  const addComment = async () => {
    if (!commentText || !selectedTicket) return;

    await axios.post(COMMENT_API, {
      ticketId: selectedTicket._id,
      user: "Sanika",
      text: commentText,
    });

    setCommentText("");
    fetchComments(selectedTicket._id);
  };

  /* ======================
     DRAG & DROP
  ====================== */
  const onDragStart = (ticket) => setDraggedTicket(ticket);

  const onDrop = async (status) => {
    if (!draggedTicket) return;

    await axios.put(`${TICKET_API}/${draggedTicket._id}`, { status });
    setDraggedTicket(null);
    fetchTickets(selectedProject);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Bug Tracker</h1>

      {/* PROJECT SELECT */}
      <select
        className="border p-2 rounded mb-4"
        value={selectedProject}
        onChange={(e) => setSelectedProject(e.target.value)}
      >
        {projects.map((p) => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>

      {/* ADD TICKET */}
      <div className="bg-white p-4 rounded shadow mb-6 flex gap-3">
        <input
          className="border p-2 rounded w-1/2"
          placeholder="Ticket title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button
          onClick={addTicket}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add Ticket
        </button>
      </div>

      {/* KANBAN */}
      <div className="grid grid-cols-3 gap-4">
        {columns.map((status) => (
          <div
            key={status}
            className="bg-gray-200 p-4 rounded min-h-[300px]"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(status)}
          >
            <h2 className="font-bold mb-3">{status}</h2>

            {tickets
              .filter((t) => t.status === status)
              .map((ticket) => (
                <div
                  key={ticket._id}
                  draggable
                  onDragStart={() => onDragStart(ticket)}
                  onClick={() => {
                    setSelectedTicket(ticket);
                    fetchComments(ticket._id);
                  }}
                  className="bg-white p-3 rounded shadow mb-2 cursor-pointer"
                >
                  <h3 className="font-semibold">{ticket.title}</h3>
                  <p className="text-sm text-gray-500">
                    Priority: {ticket.priority}
                  </p>
                </div>
              ))}
          </div>
        ))}
      </div>

      {/* COMMENTS PANEL */}
      {selectedTicket && (
        <div className="bg-white p-4 rounded shadow mt-6">
          <h2 className="font-bold mb-3">
            Comments — {selectedTicket.title}
          </h2>

          {comments.map((c) => (
            <div key={c._id} className="border-b py-2">
              <p className="text-sm font-semibold">{c.user}</p>
              <p className="text-sm">{c.text}</p>
            </div>
          ))}

          <div className="flex gap-2 mt-3">
            <input
              className="border p-2 rounded w-full"
              placeholder="Add comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button
              onClick={addComment}
              className="bg-green-600 text-white px-4 rounded"
            >
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default KanbanBoard;
