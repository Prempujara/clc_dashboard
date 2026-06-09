"use client";

import { useRouter } from "next/navigation";
import { useStudentStore } from "@/store/useStudentStore";

export default function StudentCard({ student }: any) {
  const router = useRouter();

  const deleteStudent = useStudentStore(
    (s) => s.deleteStudent
  );

  const progress =
    (student.sessionsCompleted / 10) * 100;

  return (
    <div
      className="
        clc-card
        rounded-[28px]
        p-6
        hover:scale-[1.01]
        transition-all
        duration-300
        group
      "
    >

      {/* CLICKABLE */}
      <div
        onClick={() =>
          router.push(
            `/dashboard/student/${student.id}`
          )
        }
        className="cursor-pointer"
      >

        {/* TOP */}
        <div className="flex justify-between items-start mb-8">

          {/* LEFT */}
          <div>

            <div
              className="
                w-16
                h-16
                rounded-3xl
                bg-gradient-to-br
                from-[#7AB6E8]
                to-[#F4A6B7]
                flex
                items-center
                justify-center
                text-white
                text-2xl
                font-bold
                shadow-md
                mb-5
              "
            >
              {student.name.charAt(0)}
            </div>

            <h3 className="text-2xl font-bold text-black tracking-tight">
              {student.name}
            </h3>

            <p className="text-gray-500 mt-2">
              Student Progress
            </p>

          </div>

          {/* RIGHT */}
          <div
            className="
              px-4
              py-3
              rounded-2xl
              bg-[#f3f4f6]
              text-center
            "
          >

            <p className="text-3xl font-bold text-black">
              {student.sessionsCompleted}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Sessions
            </p>

          </div>

        </div>

        {/* PROGRESS */}
        <div className="space-y-3">

          <div className="flex justify-between text-sm">

            <span className="text-gray-500">
              Progress
            </span>

            <span className="font-semibold text-black">
              {progress}%
            </span>

          </div>

          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">

            <div
              className="
                h-full
                bg-gradient-to-r
                from-[#7AB6E8]
                to-[#F4A6B7]
                transition-all
                duration-700
              "
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

      </div>

      {/* ACTIONS */}
      <div
        className="
          flex
          justify-between
          mt-8
          opacity-0
          group-hover:opacity-100
          transition-all
        "
      >

        {/* EDIT */}
        <button
          onClick={(e) => {
            e.stopPropagation();

            router.push(
              `/dashboard/edit-student/${student.id}`
            );
          }}
          className="
            px-5
            py-3
            rounded-2xl
            bg-[#f3f4f6]
            text-black
            hover:bg-[#e5e7eb]
            transition-all
          "
        >
          Edit
        </button>

        {/* DELETE */}
        <button
          onClick={(e) => {
            e.stopPropagation();

            deleteStudent(student.id);
          }}
          className="
            px-5
            py-3
            rounded-2xl
            bg-red-100
            text-red-500
            hover:bg-red-200
            transition-all
          "
        >
          Delete
        </button>

      </div>

    </div>
  );
}