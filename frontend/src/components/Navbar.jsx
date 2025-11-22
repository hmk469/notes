import React from "react";
import { Link } from "react-router"; // ✅ correct import
import { PlusIcon } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-black border-b border-white/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-green-400 font-mono tracking-tight">
            ThinkBoard
          </h1>
          <div className="flex items-center gap-4">
            <Link
              to="/create"
              className="btn btn-primary bg-green-600 hover:bg-green-700 text-black gap-2 flex items-center px-3 rounded"
            >
              <PlusIcon className="size-5" />
              <span>New Note</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
