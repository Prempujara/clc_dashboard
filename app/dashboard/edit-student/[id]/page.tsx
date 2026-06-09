"use client";

import { useParams, useRouter } from "next/navigation";
import { useStudentStore } from "@/store/useStudentStore";
import { useState } from "react";

export default function EditStudentPage() {
  const { id } = useParams();
  const router = useRouter();

  const students = useStudentStore((s) => s.students);
  const updateStudent = useStudentStore((s) => s.updateStudent);

  const student = students.find((s) => s.id === id);

  const [name, setName] = useState(student?.name || "");
  const [age, setAge] = useState(student?.age || "");
  const [contact, setContact] = useState(student?.contact || "");

  if (!student) return <div>Student not found</div>;

  const handleUpdate = () => {
    updateStudent(id as string, {
      name,
      age: Number(age),
      contact,
    });

    router.push("/dashboard/students");
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <h1 className="text-xl font-semibold">Edit Student</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-4 py-2 bg-black/40 border border-white/10"
      />

      <input
        value={age}
        onChange={(e) => setAge(e.target.value)}
        className="w-full px-4 py-2 bg-black/40 border border-white/10"
      />

      <input
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        className="w-full px-4 py-2 bg-black/40 border border-white/10"
      />

      <button
        onClick={handleUpdate}
        className="w-full py-2 bg-gradient-to-r from-purple-600 to-blue-500"
      >
        Save Changes
      </button>
    </div>
  );
}