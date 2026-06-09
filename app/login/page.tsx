"use client";

import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div
      className="
        min-h-screen
        bg-[#f7f7f7]
        relative
        overflow-hidden
        flex
        items-center
        justify-center
        px-6
      "
    >

      {/* TOP RIGHT BLOB */}
      <div
        className="
          absolute
          top-0
          right-0
          w-[500px]
          h-[500px]
          rounded-full
          bg-[#F4A6B7]/20
          blur-3xl
        "
      />

      {/* BOTTOM LEFT BLOB */}
      <div
        className="
          absolute
          bottom-0
          left-0
          w-[500px]
          h-[500px]
          rounded-full
          bg-[#7AB6E8]/20
          blur-3xl
        "
      />

      {/* CARD */}
      <div
        className="
          relative
          z-10
          w-full
          max-w-6xl
          bg-white/90
          backdrop-blur-xl
          rounded-[40px]
          border
          border-white
          shadow-xl
          overflow-hidden
          grid
          lg:grid-cols-2
        "
      >

        {/* LEFT */}
        <div
          className="
            hidden
            lg:flex
            flex-col
            justify-center
            p-14
            bg-gradient-to-br
            from-[#7AB6E8]
            to-[#F4A6B7]
            text-white
            relative
            overflow-hidden
          "
        >

          {/* DECOR */}
          <div
            className="
              absolute
              -top-20
              -right-20
              w-72
              h-72
              rounded-full
              bg-white/10
            "
          />

          <div className="relative z-10">

            <div
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-white/20
                text-sm
                mb-6
              "
            >
              Creative Links Club
            </div>

            <h1 className="text-6xl font-black leading-tight">
              Mentor
              <br />
              Dashboard
            </h1>

            <p className="text-white/80 text-xl mt-6 leading-relaxed max-w-lg">
              Track student growth, manage reviews,
              and monitor mentorship progress through
              the CLC learning platform.
            </p>

          </div>

        </div>

        {/* RIGHT */}
        <div className="p-10 lg:p-14 flex items-center">

          <div className="w-full">

            {/* MOBILE LOGO */}
            <div className="lg:hidden mb-8">

              <h1 className="text-5xl font-black gradient-text">
                CLC
              </h1>

              <p className="text-gray-500 mt-2">
                Mentor Dashboard
              </p>

            </div>

            {/* HEADER */}
            <div className="mb-10">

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
                  mb-5
                "
              >
                Welcome Back
              </div>

              <h2 className="text-5xl font-black text-black">
                Login
              </h2>

              <p className="text-gray-500 mt-4 text-lg">
                Enter your mentor credentials to continue
              </p>

            </div>

            {/* FORM */}
            <LoginForm />

          </div>

        </div>

      </div>

    </div>
  );
}