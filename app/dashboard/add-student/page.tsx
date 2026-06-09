"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useStudentStore } from "@/store/useStudentStore";

export default function AddStudentPage() {
  const router = useRouter();

  const addStudent = useStudentStore(
    (s) => s.addStudent
  );

  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleAdd = () => {
    if (!name || !age) return;

    addStudent({
      id: crypto.randomUUID(),

      name,

      age,

      sessionsCompleted: 0,

      reviews: [],
    });

    router.push("/dashboard/students");
  };

  return (
    <div className="max-w-5xl space-y-8">

      {/* HERO */}
      <div
        className="
          rounded-[36px]
          overflow-hidden
          relative
          p-10
          bg-white
          border
          border-gray-200
          shadow-sm
        "
      >

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          {/* LEFT */}
          <div>

            <div
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-[#EEF2FF]
                text-sm
                text-[#4F46E5]
                mb-5
              "
            >
              Student Onboarding
            </div>

            <h1 className="text-5xl font-black text-black tracking-tight">
              Add New Student
            </h1>

            <p className="text-gray-500 mt-4 text-lg max-w-2xl">
              Create a new student profile and begin tracking
              their mentorship journey through the CLC platform.
            </p>

          </div>

          {/* ICON */}
          <div
            className="
              w-28
              h-28
              rounded-[32px]
              bg-gradient-to-br
              from-[#7AB6E8]
              to-[#8B5CF6]
              flex
              items-center
              justify-center
              text-white
              text-5xl
              shadow-lg
            "
          >
            ➕
          </div>

        </div>

      </div>

      {/* FORM */}
      <div
        className="
          clc-card
          rounded-[36px]
          p-10
        "
      >

        {/* HEADER */}
        <div className="mb-10">

          <h2 className="text-4xl font-black text-black">
            Student Information
          </h2>

          <p className="text-gray-500 mt-3 text-lg">
            Enter student details to create a new profile
          </p>

        </div>

        {/* INPUTS */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* NAME */}
          <div className="space-y-3">

            <label className="text-sm font-medium text-gray-600">
              Student Name
            </label>

            <input
              placeholder="Enter student name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="
                clc-input
                w-full
                rounded-[24px]
                px-5
                py-5
              "
            />

          </div>

          {/* AGE */}
          <div className="space-y-3">

            <label className="text-sm font-medium text-gray-600">
              Student Age
            </label>

            <input
              placeholder="Enter student age"
              value={age}
              onChange={(e) =>
                setAge(e.target.value)
              }
              className="
                clc-input
                w-full
                rounded-[24px]
                px-5
                py-5
              "
            />

          </div>

        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-4 mt-10">

          {/* CANCEL */}
          <button
            onClick={() =>
              router.push("/dashboard/student")
            }
            className="
              px-7
              py-4
              rounded-2xl
              border
              border-gray-200
              bg-white
              text-black
              hover:bg-gray-50
              transition-all
            "
          >
            Cancel
          </button>

          {/* SUBMIT */}
          <button
            onClick={handleAdd}
            className="
              bg-[#8BC53F]
              hover:bg-[#7AB337]
              transition-all
              text-black
              px-8
              py-4
              rounded-2xl
              font-semibold
              shadow-sm
            "
          >
            Add Student
          </button>

        </div>

      </div>

    </div>
  );
}