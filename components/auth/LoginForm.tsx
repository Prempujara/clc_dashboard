"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const router = useRouter();

  const handleLogin = async (
    e?: React.FormEvent
  ) => {

    e?.preventDefault();

    setLoading(true);

    try {

      const response = await fetch(
  "/api/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "text/plain",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      if (data.success) {

        localStorage.setItem(
          "isLoggedIn",
          "true"
        );

        localStorage.setItem(
          "mentor",
          JSON.stringify(data.mentor)
        );

        router.push("/dashboard");

      } else {

        alert("Invalid credentials");

      }

    } catch (error) {

      console.log(error);

      alert("Something went wrong");

    }

    setLoading(false);

  };

  return (
    <form
      onSubmit={handleLogin}
      className="space-y-5"
    >

      {/* EMAIL */}
      <div className="space-y-3">

        <label className="text-sm font-medium text-gray-600">
          Email Address
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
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

      {/* PASSWORD */}
      <div className="space-y-3">

        <label className="text-sm font-medium text-gray-600">
          Password
        </label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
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

      {/* BUTTON */}
      <button
        type="submit"
        disabled={loading}
        className="
          w-full
          bg-[#8BC53F]
          hover:bg-[#7AB337]
          transition-all
          text-black
          py-5
          rounded-[24px]
          font-semibold
          shadow-sm
          mt-4
        "
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}