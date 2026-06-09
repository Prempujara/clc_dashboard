"use client";

import { useParams } from "next/navigation";
import { useStudentStore } from "@/store/useStudentStore";

import ReviewSection from "@/components/students/detail/ReviewSection";

export default function StudentDetailPage() {
  const { id } = useParams();

  const students = useStudentStore(
    (s) => s.students
  );

  const student = students.find(
    (s) => s.id === id
  );

  if (!student) {
    return (
      <div className="text-black">
        Student not found
      </div>
    );
  }

  const progress =
    (student.sessionsCompleted / 10) * 100;

  const handleCopy = () => {
    const link = `${window.location.origin}/parent/student/${student.id}`;

    navigator.clipboard.writeText(link);

    alert("Parent link copied!");
  };

  return (
    <div className="space-y-8 max-w-7xl">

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

        {/* TOP */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          {/* LEFT */}
          <div className="flex items-center gap-6">

            {/* AVATAR */}
            <div
              className="
                w-24
                h-24
                rounded-[32px]
                bg-gradient-to-br
                from-[#7AB6E8]
                to-[#F4A6B7]
                flex
                items-center
                justify-center
                text-white
                text-4xl
                font-black
                shadow-lg
              "
            >
              {student.name.charAt(0)}
            </div>

            {/* INFO */}
            <div>

              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-full
                  bg-[#F3F4F6]
                  text-sm
                  text-gray-600
                  mb-4
                "
              >
                Student Profile
              </div>

              <h1 className="text-5xl font-black text-black tracking-tight">
                {student.name}
              </h1>

              <p className="text-gray-500 mt-3 text-lg">
                Monitor student learning progress and mentor feedback
              </p>

            </div>

          </div>

          {/* ACTION */}
          <button
            onClick={handleCopy}
            className="
              bg-[#8BC53F]
              hover:bg-[#7AB337]
              transition-all
              text-black
              px-7
              py-4
              rounded-2xl
              font-semibold
              shadow-sm
            "
          >
            Copy Parent Link
          </button>

        </div>

      </div>

      {/* PROGRESS CARD */}
      <div
        className="
          clc-card
          rounded-[36px]
          p-8
        "
      >

        {/* TOP */}
        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-3xl font-black text-black">
              Learning Progress
            </h2>

            <p className="text-gray-500 mt-2">
              Overall student journey tracking
            </p>

          </div>

          <div
            className="
              w-20
              h-20
              rounded-[28px]
              bg-[#EEF2FF]
              flex
              items-center
              justify-center
              text-3xl
            "
          >
            🚀
          </div>

        </div>

        {/* NUMBERS */}
        <div className="flex items-end justify-between mb-6">

          <div>

            <p className="text-gray-500">
              Sessions Completed
            </p>

            <h3 className="text-6xl font-black text-black mt-2">
              {student.sessionsCompleted}
            </h3>

          </div>

          <div className="text-right">

            <p className="text-gray-500">
              Completion
            </p>

            <h3 className="text-3xl font-bold text-black mt-2">
              {progress}%
            </h3>

          </div>

        </div>

        {/* BAR */}
        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">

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

      {/* REVIEWS */}
      <ReviewSection studentId={student.id} />

    </div>
  );
}