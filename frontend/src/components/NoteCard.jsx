import React from "react";
import { Link, useNavigate } from "react-router"; // ✅ Correct import
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

const NoteCard = ({ note, onDelete }) => {
  const navigate = useNavigate();

  const formattedDate = new Date(note.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${note._id}`);
      toast.success("Note deleted");
      if (onDelete) onDelete(note._id); // refresh list
    } catch (error) {
      if (error.response) {
        console.error("Delete failed:", error.response.data);
        toast.error(`Failed: ${error.response.status}`);
      } else {
        console.error("Delete failed:", error.message);
        toast.error("Network error");
      }
    }
  };

  return (
    <li className="bg-base-300 p-4 rounded-lg hover:shadow-md transition">
      <Link to={`/note/${note._id}`} className="block">
        <h3 className="text-lg font-bold text-green-400 mb-1">{note.title}</h3>
        <p className="text-sm text-white/80 mb-2">{note.content}</p>
      </Link>
      <div className="flex items-center justify-between text-xs text-white/60">
        <span>{formattedDate}</span>
        <div className="flex items-center gap-2">
          <Link to={`/note/${note._id}`} className="hover:text-green-400">
            <PenSquareIcon className="w-4 h-4" />
          </Link>
          <button onClick={handleDelete} className="hover:text-red-400">
            <Trash2Icon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </li>
  );
};

export default NoteCard;
