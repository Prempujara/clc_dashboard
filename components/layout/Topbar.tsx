"use client";

import { useEffect, useState } from "react";
import { useStudentStore } from "@/store/useStudentStore";

export default function Topbar() {
  const [value, setValue] = useState("");

  const setSearch = useStudentStore(
    (s) => s.setSearch
  );

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(value);
    }, 250);

    return () => clearTimeout(t);
  }, [value, setSearch]);

  return (
    <div
      className="
        h-24
        bg-white/80
        backdrop-blur-xl
        border-b
        border-gray-200
        flex
        items-center
        justify-between
        px-8
      "
    >

      {/* LEFT */}
      <div>

        <h1 className="text-3xl font-bold text-black">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Manage student growth and mentor feedback
        </p>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        {/* SEARCH */}
        <input
          placeholder="Search students..."
          value={value}
          onChange={(e) =>
            setValue(e.target.value)
          }
          className="
            w-80
            bg-white
            shadow-sm
            border
            border-gray-200
            rounded-2xl
            px-5
            py-4
            outline-none
            text-black
          "
        />

        {/* AVATAR */}
        <div
          className="
            w-14
            h-14
            rounded-2xl
            bg-gradient-to-r
            from-[#7AB6E8]
            to-[#8B5CF6]
            flex
            items-center
            justify-center
            font-bold
            text-white
            shadow-lg
          "
        >
          M
        </div>

      </div>

    </div>
  );
}