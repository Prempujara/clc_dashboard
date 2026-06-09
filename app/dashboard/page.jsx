"use client";

import Link from "next/link";

import { useStudentStore } from "@/store/useStudentStore";

export default function DashboardPage() {
  const students = useStudentStore(
    (s) => s.students
  );

  const totalStudents = students.length;

  const totalReviews = students.reduce(
    (acc, student) =>
      acc + student.reviews.length,
    0
  );

  const avgProgress =
    students.length === 0
      ? 0
      : Math.round(
          students.reduce(
            (acc, s) =>
              acc + s.sessionsCompleted,
            0
          ) /
            students.length
        );

  return (
    <div className="space-y-8">

      {/* HERO */}
      <div
        className="
          rounded-[36px]
          overflow-hidden
          relative
          p-10
          bg-gradient-to-br
          from-[#7AB6E8]
          to-[#F4A6B7]
          text-white
        "
      >

        {/* BG CIRCLE */}
        <div
          className="
            absolute
            -top-20
            -right-20
            w-72
            h-72
            rounded-full
            bg-white/10
            blur-3xl
          "
        />

        <div className="relative z-10 max-w-3xl">

          <h1 className="text-6xl font-black leading-tight tracking-tight">
            Welcome Back,
            <br />
            Mentor 👋
          </h1>

          <p className="text-white/80 text-xl mt-5 leading-relaxed">
            Track student progress, manage reviews,
            and monitor learning growth across the
            CLC mentorship journey.
          </p>

          {/* ACTIONS */}
          <div className="flex gap-4 mt-8">

            <Link href="/dashboard/student">

              <button
                className="
                  bg-white
                  text-black
                  px-7
                  py-4
                  rounded-2xl
                  font-semibold
                  hover:scale-[1.02]
                  transition-all
                "
              >
                View Students
              </button>

            </Link>

            <Link href="/dashboard/add-student">

              <button
                className="
                  bg-white/15
                  backdrop-blur-xl
                  border
                  border-white/20
                  px-7
                  py-4
                  rounded-2xl
                  font-semibold
                  hover:bg-white/20
                  transition-all
                "
              >
                Add Student
              </button>

            </Link>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* TOTAL STUDENTS */}
        <div
          className="
            clc-card
            rounded-[32px]
            p-8
          "
        >

          <div
            className="
              w-16
              h-16
              rounded-3xl
              bg-[#E0F2FE]
              flex
              items-center
              justify-center
              text-3xl
              mb-6
            "
          >
            👨‍🎓
          </div>

          <p className="text-gray-500">
            Total Students
          </p>

          <h2 className="text-5xl font-black text-black mt-3">
            {totalStudents}
          </h2>

        </div>

        {/* REVIEWS */}
        <div
          className="
            clc-card
            rounded-[32px]
            p-8
          "
        >

          <div
            className="
              w-16
              h-16
              rounded-3xl
              bg-[#FCE7F3]
              flex
              items-center
              justify-center
              text-3xl
              mb-6
            "
          >
            ✍️
          </div>

          <p className="text-gray-500">
            Total Reviews
          </p>

          <h2 className="text-5xl font-black text-black mt-3">
            {totalReviews}
          </h2>

        </div>

        {/* AVG PROGRESS */}
        <div
          className="
            clc-card
            rounded-[32px]
            p-8
          "
        >

          <div
            className="
              w-16
              h-16
              rounded-3xl
              bg-[#DCFCE7]
              flex
              items-center
              justify-center
              text-3xl
              mb-6
            "
          >
            🚀
          </div>

          <p className="text-gray-500">
            Average Progress
          </p>

          <h2 className="text-5xl font-black text-black mt-3">
            {avgProgress}/10
          </h2>

        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div
        className="
          clc-card
          rounded-[36px]
          p-8
        "
      >

        <div className="mb-8">

          <h2 className="text-4xl font-black text-black">
            Quick Access
          </h2>

          <p className="text-gray-500 mt-3">
            Navigate through your mentor tools
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* STUDENTS */}
          <Link href="/dashboard/student">

            <div
              className="
                rounded-[32px]
                bg-[#F9FAFB]
                border
                border-gray-200
                p-8
                hover:scale-[1.01]
                transition-all
                cursor-pointer
              "
            >

              <div
                className="
                  w-16
                  h-16
                  rounded-3xl
                  bg-gradient-to-r
                  from-[#7AB6E8]
                  via-[#F4A6B7]
                  flex
                  items-center
                  justify-center
                  text-3xl
                  text-white
                  mb-6
                "
              >
                📚
              </div>

              <h3 className="text-3xl font-bold text-black">
                Manage Students
              </h3>

              <p className="text-gray-500 mt-3">
                View and track student profiles
              </p>

            </div>

          </Link>

          {/* ADD */}
          <Link href="/dashboard/add-student">

            <div
              className="
                rounded-[32px]
                bg-[#F9FAFB]
                border
                border-gray-200
                p-8
                hover:scale-[1.01]
                transition-all
                cursor-pointer
              "
            >

              <div
                className="
                  w-16
                  h-16
                  rounded-3xl
                  bg-gradient-to-r
                  from-[#8BC53F]
                  to-[#7AB6E8]
                  flex
                  items-center
                  justify-center
                  text-3xl
                  text-white
                  mb-6
                "
              >
                ➕
              </div>

              <h3 className="text-3xl font-bold text-black">
                Add Student
              </h3>

              <p className="text-gray-500 mt-3">
                Create and onboard new students
              </p>

            </div>

          </Link>

        </div>

      </div>

    </div>
  );
}