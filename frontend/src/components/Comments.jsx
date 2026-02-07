import { useEffect, useState } from "react";
import { getComments, addComment } from "../services/commentService";

const Comments = ({ ticketId }) => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchComments();
  }, [ticketId]);

  const fetchComments = async () => {
    try {
      const res = await getComments(ticketId);
      setComments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      await addComment({ ticketId, text }, token);
      setText("");
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-2">Comments</h3>

      <div className="space-y-2">
        {comments.map((c) => (
          <div
            key={c._id}
            className="p-3 border rounded bg-gray-50 text-sm"
          >
            <p>{c.text}</p>
            <span className="text-xs text-gray-500">
              {new Date(c.createdAt).toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-3">
        <textarea
          className="w-full border rounded p-2 text-sm"
          rows="3"
          placeholder="Add a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="mt-2 bg-blue-600 text-white px-3 py-1 rounded"
        >
          Add Comment
        </button>
      </form>
    </div>
  );
};

export default Comments;
