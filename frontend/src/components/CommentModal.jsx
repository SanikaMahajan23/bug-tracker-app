import { useEffect, useState } from "react";
import axios from "axios";

const COMMENT_API = "http://localhost:5002/api/comments";

function CommentModal({ ticket, onClose }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    if (ticket) {
      fetchComments();
    }
  }, [ticket]);

  const fetchComments = async () => {
    const res = await axios.get(`${COMMENT_API}/${ticket._id}`);
    setComments(res.data);
  };

  const addComment = async () => {
    if (!text) return;

    await axios.post(COMMENT_API, {
      ticketId: ticket._id,
      text
    });

    setText("");
    fetchComments();
  };

  if (!ticket) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white w-[500px] rounded-lg p-5">
        <h2 className="text-xl font-bold mb-2">
          {ticket.title}
        </h2>

        <p className="text-sm text-gray-600 mb-4">
          Status: {ticket.status}
        </p>

        {/* COMMENTS LIST */}
        <div className="max-h-60 overflow-y-auto mb-3">
          {comments.map((c) => (
            <div
              key={c._id}
              className="border-b py-2 text-sm"
            >
              <p className="font-semibold">
                {c.user?.name || "User"}
              </p>
              <p>{c.text}</p>
            </div>
          ))}
        </div>

        {/* ADD COMMENT */}
        <textarea
          className="border w-full p-2 rounded mb-2"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="flex justify-between">
          <button
            onClick={addComment}
            className="bg-blue-600 text-white px-4 py-1 rounded"
          >
            Add Comment
          </button>

          <button
            onClick={onClose}
            className="text-red-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default CommentModal;
