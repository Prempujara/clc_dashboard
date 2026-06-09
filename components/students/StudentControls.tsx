"use client";

import { useStudentStore } from "@/store/useStudentStore";

export default function StudentControls() {
  const setSortBy = useStudentStore((s) => s.setSortBy);
  const setFilterBy = useStudentStore((s) => s.setFilterBy);
  const setSearch = useStudentStore((s) => s.setSearch);

  return (
    <div className="flex gap-4 flex-wrap">
      
      {/* Sort */}
      <select
        onChange={(e) => setSortBy(e.target.value)}
        className="px-4 py-2 bg-black/40 border border-white/10 rounded-lg"
      >
        <option value="name">Sort by Name</option>
        <option value="sessions">Sort by Sessions</option>
      </select>

      {/* Filter */}
      <select
        onChange={(e) => setFilterBy(e.target.value)}
        className="px-4 py-2 bg-black/40 border border-white/10 rounded-lg"
      >
        <option value="all">All Students</option>
        <option value="low">Low (0-3)</option>
        <option value="medium">Medium (4-7)</option>
        <option value="high">High (8-10)</option>
      </select>

      {/* Reset */}
      <button
        onClick={() => {
          setSearch("");
          setSortBy("name");
          setFilterBy("all");
        }}
        className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition"
      >
        Reset
      </button>
    </div>
  );
}