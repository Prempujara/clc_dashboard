"use client";

import { useState } from "react";
import { useStudentStore } from "@/store/useStudentStore";

export default function ReviewSection({
  studentId,
}: any) {
  const [feedback, setFeedback] =
    useState("");

  const [session, setSession] =
    useState("");

  const students = useStudentStore(
    (s) => s.students
  );

  const addReview = useStudentStore(
    (s) => s.addReview
  );

  const student = students.find(
    (s) => s.id === studentId
  );

  const handleAdd = () => {
    if (!feedback || !session) return;

    addReview(studentId, {
      session: Number(session),
      feedback,
      date: new Date().toISOString(),
    });

    setFeedback("");
    setSession("");
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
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
          Mentor Reviews
        </div>

        <h2 className="text-4xl font-black text-black">
          Session Feedback
        </h2>

        <p className="text-gray-500 mt-3 text-lg">
          Track mentor observations and student learning progress
        </p>

      </div>

      {/* REVIEW LIST */}
      <div className="space-y-5">

        {student?.reviews.length === 0 ? (

          <div
            className="
              clc-card
              rounded-[32px]
              p-12
              text-center
            "
          >

            <div
              className="
                w-20
                h-20
                rounded-full
                bg-[#F3F4F6]
                flex
                items-center
                justify-center
                text-4xl
                mx-auto
                mb-6
              "
            >
              ✍️
            </div>

            <h3 className="text-2xl font-bold text-black">
              No Reviews Yet
            </h3>

            <p className="text-gray-500 mt-3">
              Add mentor feedback to start tracking progress
            </p>

          </div>

        ) : (

          student?.reviews.map((r, i) => (

            <div
              key={i}
              className="
                clc-card
                rounded-[32px]
                p-8
              "
            >

              {/* TOP */}
              <div className="flex items-center justify-between mb-6">

                <div
                  className="
                    px-5
                    py-3
                    rounded-2xl
                    bg-gradient-to-r
                    from-[#7AB6E8]
                    to-[#F4A6B7]
                    text-white
                    font-semibold
                    shadow-sm
                  "
                >
                  Session {r.session}
                </div>

                <div className="text-sm text-gray-400">
                  Mentor Feedback
                </div>

              </div>

              {/* TEXT */}
              <p className="text-gray-700 leading-relaxed text-lg">
                {r.feedback}
              </p>

            </div>

          ))

        )}

      </div>

      {/* ADD REVIEW */}
      <div
        className="
          clc-card
          rounded-[36px]
          p-8
        "
      >

        {/* HEADER */}
        <div className="mb-8">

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
              to-[#F4A6B7]
              mb-4
            "
          >
            Add Feedback
          </div>

          <h3 className="text-3xl font-black text-black">
            Create New Review
          </h3>

          <p className="text-gray-500 mt-3">
            Record student observations and mentor notes
          </p>

        </div>

        {/* INPUTS */}
        <div className="grid md:grid-cols-2 gap-5 mb-5">

          {/* SESSION */}
          <input
            placeholder="Session Number"
            value={session}
            onChange={(e) =>
              setSession(e.target.value)
            }
            className="
              clc-input
              rounded-2xl
              px-5
              py-4
            "
          />

          {/* LABEL */}
          <div
            className="
              rounded-2xl
              bg-[#F9FAFB]
              border
              border-gray-200
              flex
              items-center
              justify-center
              text-gray-500
              font-medium
            "
          >
            Session Review
          </div>

        </div>

        {/* TEXTAREA */}
        <textarea
          placeholder="Write mentor feedback..."
          value={feedback}
          onChange={(e) =>
            setFeedback(e.target.value)
          }
          className="
            clc-input
            w-full
            min-h-[180px]
            rounded-[28px]
            px-5
            py-5
            resize-none
          "
        />

        {/* BUTTON */}
        <button
          onClick={handleAdd}
          className="
            mt-6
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
          Add Review
        </button>

      </div>

    </div>
  );
}