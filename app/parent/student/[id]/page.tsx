"use client";

import { useParams } from "next/navigation";
import { useStudentStore } from "@/store/useStudentStore";

export default function ParentStudentView() {
  const { id } = useParams();

  const students = useStudentStore(
    (s) => s.students
  );

  const student = students.find(
    (s) => s.id === id
  );

  if (!student) {
    return (
      <div className="min-h-screen bg-[#0b1020] flex items-center justify-center text-white">
        Student not found
      </div>
    );
  }

  const progress =
    (student.sessionsCompleted / 10) * 100;

  return (
    <div className="min-h-screen bg-[#0b1020] text-white px-6 py-10">

      <div className="max-w-6xl mx-auto space-y-8">

        {/* HERO */}
        <div
          className="
            clc-card
            clc-glow
            rounded-[40px]
            p-10
          "
        >

          <div className="flex justify-between items-start flex-wrap gap-8">

            {/* LEFT */}
            <div className="flex items-center gap-6">

              {/* AVATAR */}
              <div
                className="
                  w-24 h-24
                  rounded-[28px]
                  clc-gradient
                  flex items-center justify-center
                  text-4xl font-bold
                "
              >
                {student.name.charAt(0)}
              </div>

              {/* INFO */}
              <div>

                <h1
                  className="
                    text-5xl
                    font-bold
                    tracking-tight
                    gradient-text
                  "
                >
                  {student.name}
                </h1>

                <p className="text-gray-400 mt-3 text-lg">
                  Student Learning Progress Report
                </p>

              </div>

            </div>

            {/* STATUS */}
            <div
              className="
                px-6 py-4
                rounded-2xl
                bg-white/5
                border border-white/10
              "
            >

              <p className="text-sm text-gray-400">
                Current Progress
              </p>

              <p className="text-3xl font-bold mt-1">
                {student.sessionsCompleted}/10
              </p>

            </div>

          </div>

        </div>

        {/* PROGRESS */}
        <div
          className="
            clc-card
            rounded-[36px]
            p-8
            space-y-6
          "
        >

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-3xl font-semibold">
                Learning Journey
              </h2>

              <p className="text-gray-400 mt-2">
                Track overall student growth and consistency
              </p>

            </div>

            <div
              className="
                w-16 h-16
                rounded-3xl
                clc-gradient
                flex items-center justify-center
                text-2xl
              "
            >
              🚀
            </div>

          </div>

          {/* BAR */}
          <div className="space-y-4">

            <div className="h-5 bg-white/10 rounded-full overflow-hidden">

              <div
                className="
                  h-full
                  clc-gradient
                  transition-all
                  duration-700
                "
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

            <div className="flex justify-between text-sm text-gray-400">

              <span>Progress</span>

              <span>{progress}% Completed</span>

            </div>

          </div>

        </div>

        {/* REVIEWS */}
        <div
          className="
            clc-card
            rounded-[36px]
            p-8
            space-y-8
          "
        >

          <div>

            <h2 className="text-3xl font-bold gradient-text">
              Mentor Feedback
            </h2>

            <p className="text-gray-400 mt-2">
              Session reviews and observations
            </p>

          </div>

          {/* REVIEW LIST */}
          <div className="space-y-5">

            {student.reviews.length === 0 ? (

              <div
                className="
                  bg-white/5
                  border border-white/5
                  rounded-3xl
                  p-10
                  text-center
                  text-gray-400
                "
              >
                No mentor feedback available yet
              </div>

            ) : (

              student.reviews.map((r, i) => (

                <div
                  key={i}
                  className="
                    bg-white/5
                    border border-white/5
                    rounded-3xl
                    p-6
                    hover:border-purple-500/20
                    transition-all
                  "
                >

                  <div className="flex justify-between items-center mb-5">

                    <div
                      className="
                        px-5 py-2
                        rounded-2xl
                        clc-gradient
                        text-sm font-medium
                      "
                    >
                      Session {r.session}
                    </div>

                    <div className="text-sm text-gray-500">
                      Mentor Review
                    </div>

                  </div>

                  <p className="text-gray-200 leading-relaxed text-lg">
                    {r.feedback}
                  </p>

                </div>

              ))

            )}

          </div>

        </div>

      </div>

    </div>
  );
}