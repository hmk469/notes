import React, { useState } from "react";
import { ArrowLeftIcon, PlusIcon } from "lucide-react";
import { Link } from "react-router"; // ✅ Correct import
import axios from "axios";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) {
      toast.error("Please fill in both fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/notes", {
        title,
        content,
      }); // ✅ Correct backend URL
      toast.success("Note created successfully");
      setTitle("");
      setContent("");
    } catch (error) {
      console.error("Error creating note:", error);
      if (error.message === "Network Error") {
        toast.error("Cannot connect to server. Check your backend.");
      } else if (error.response) {
        toast.error(`Server error: ${error.response.status}`);
      } else {
        toast.error("Unexpected error occurred");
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
        <h2 className="text-2xl font-bold text-green-400 mb-4">
          Create New Note
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            className="w-full p-3 rounded bg-base-300 text-white placeholder:text-white/50 border border-white/10"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Write your note here..."
            className="w-full p-3 rounded bg-base-300 text-white placeholder:text-white/50 h-40 resize-none border border-white/10"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button
            type="submit"
            className="btn bg-green-600 hover:bg-green-700 text-black px-4 py-2 rounded inline-flex items-center gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            Create Note
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePage;
