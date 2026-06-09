"use client";

export default function StudentProfile({ student }: any) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-6">
      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-2xl font-bold">
        {student.name.charAt(0)}
      </div>

      <div>
        <h2 className="text-2xl font-semibold">{student.name}</h2>
        <p className="text-gray-400">Age: {student.age}</p>
      </div>
    </div>
  );
}