"use client";

import { useState } from "react";
import { useStudentStore } from "@/store/useStudentStore";
import { useRouter } from "next/navigation";

export default function AddStudentForm() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    contact: "",
  });

  const addStudent = useStudentStore((state) => state.addStudent);
  const router = useRouter();

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!form.name || !form.age) return;

    const newStudent = {
      id: Date.now().toString(),
      name: form.name,
      age: Number(form.age),
      contact: form.contact,
      sessionsCompleted: 0,
    };

    addStudent(newStudent);

    router.push("/dashboard/student");
  };

  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-6">
      <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
        className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10"
      />

      <input
        name="age"
        type="number"
        placeholder="Age"
        onChange={handleChange}
        className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10"
      />

      <input
        name="contact"
        placeholder="Contact"
        onChange={handleChange}
        className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10"
      />

      <button
        onClick={handleSubmit}
        className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500"
      >
        Add Student
      </button>
    </div>
  );
}