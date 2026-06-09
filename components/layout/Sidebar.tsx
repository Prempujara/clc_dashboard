"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  {
    name: "Dashboard",
    href: "/dashboard",
  },
  {
    name: "Students",
    href: "/dashboard/student",
  },
  {
    name: "Add Student",
    href: "/dashboard/add-student",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div
      className="
        w-72
        bg-gradient-to-b
        from-white
        to-[#f3f4f6]
        border-r
        border-gray-200
        p-6
      "
    >

      {/* LOGO */}
      <div className="mb-12">

        <h1 className="text-5xl font-black tracking-tight gradient-text">
          CLC
        </h1>

        <p className="text-gray-500 mt-2">
          Mentor Dashboard
        </p>

      </div>

      {/* NAV */}
      <div className="space-y-3">

        {nav.map((item) => {
          const active = pathname === item.href;

          return (
            <Link key={item.name} href={item.href}>

              <div
                className={`
                  px-5 py-4 rounded-2xl transition-all cursor-pointer font-medium
                  ${
                    active
                      ? "bg-gradient-to-r from-[#7AB6E8] to-[#F4A6B7] text-white shadow-lg"
                      : "text-gray-700 hover:bg-white"
                  }
                `}
              >
                {item.name}
              </div>

            </Link>
          );
        })}

      </div>

    </div>
  );
}