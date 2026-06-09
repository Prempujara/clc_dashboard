"use client";

import { motion } from "framer-motion";

export default function LoginVisual() {
  return (
    <div className="hidden md:flex w-1/2 relative items-center justify-center overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-700 via-indigo-800 to-black opacity-60" />

      {/* Glow Orb */}
      <div className="absolute w-[400px] h-[400px] bg-purple-600 rounded-full blur-[120px] opacity-30 animate-pulse" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="z-10 text-center px-10"
      >
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
          CLC Dashboard
        </h1>

        <p className="text-gray-300 text-lg">
          Track. Manage. Transform Student Growth.
        </p>
      </motion.div>
    </div>
  );
}