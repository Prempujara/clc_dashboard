"use client";

import StudentCard from "./StudentCard";
import { useStudentStore } from "@/store/useStudentStore";

export default function StudentGrid() {
  const { students, search, sortBy, filterBy } = useStudentStore();

  let filtered = [...students];

  filtered = filtered.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  if (filterBy === "low") {
    filtered = filtered.filter((s) => s.sessionsCompleted <= 3);
  } else if (filterBy === "medium") {
    filtered = filtered.filter(
      (s) => s.sessionsCompleted >= 4 && s.sessionsCompleted <= 7
    );
  } else if (filterBy === "high") {
    filtered = filtered.filter((s) => s.sessionsCompleted >= 8);
  }

  if (sortBy === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "sessions") {
    filtered.sort((a, b) => b.sessionsCompleted - a.sessionsCompleted);
  }

  if (filtered.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        No students found
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {filtered.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}