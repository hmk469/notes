import React, { useState, useEffect } from "react";
import { ArrowLeftIcon, Trash2Icon, SaveIcon } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router"; // ✅ Correct import
import axios from "axios";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";

const NoteDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `http://localhost:5000/api/notes/${id}`
        );
        setNote(response.data);
      } catch (error) {
        console.error("Error fetching note:", error);
        toast.error("Failed to load note");
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  const handleSave = async () => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/notes/${id}`,
        {
          title: note.title,
          content: note.content,
        }
      );
      toast.success("Note updated");
      setNote(response.data); // ✅ update state with latest data
    } catch (error) {
      if (error.response) {
        console.error("Error updating note:", error.response.data);
        toast.error(`Failed to save changes: ${error.response.status}`);
      } else {
        console.error("Error updating note:", error.message);
        toast.error("Network error while saving");
      }
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`);
      toast.success("Note deleted");
      navigate("/");
    } catch (error) {
      if (error.response) {
        console.error("Error deleting note:", error.response.data);
        toast.error(`Failed to delete: ${error.response.status}`);
      } else {
        console.error("Error deleting note:", error.message);
        toast.error("Network error while deleting");
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="max-w-xl mx-auto p-6">
        <Link
          to="/"
          className="inline-flex items-center text-green-400 hover:underline mb-4"
        >
          <ArrowLeftIcon className="w-4 h-4 mr-1" />
          Back to Notes
        </Link>
        <h2 className="text-2xl font-bold text-green-400 mb-4">Edit Note</h2>

        {loading ? (
          <p className="text-center text-primary">Loading note...</p>
        ) : (
          <>
            <input
              type="text"
              className="w-full p-3 rounded bg-base-300 text-white placeholder:text-white/50 mb-4"
              placeholder="Title"
              value={note.title}
              onChange={(e) => setNote({ ...note, title: e.target.value })}
            />
            <textarea
              className="w-full p-3 rounded bg-base-300 text-white placeholder:text-white/50 h-40 resize-none mb-4"
              placeholder="Write your note here..."
              value={note.content}
              onChange={(e) => setNote({ ...note, content: e.target.value })}
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={handleDelete}
                className="btn bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded inline-flex items-center gap-2"
              >
                <Trash2Icon className="w-4 h-4" />
                Delete Note
              </button>
              <button
                onClick={handleSave}
                className="btn bg-green-600 hover:bg-green-700 text-black px-4 py-2 rounded inline-flex items-center gap-2"
              >
                <SaveIcon className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default NoteDetailPage;
