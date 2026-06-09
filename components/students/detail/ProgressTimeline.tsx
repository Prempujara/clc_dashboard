"use client";

export default function ProgressTimeline({ sessionsCompleted }: any) {
  const milestones = [3, 6, 10];

  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
      <h3 className="mb-4 font-semibold">Session Progress</h3>

      <div className="flex flex-col gap-6">
        {milestones.map((m) => {
          const completed = sessionsCompleted >= m;

          return (
            <div key={m} className="flex items-center gap-4">
              <div
                className={`w-4 h-4 rounded-full ${
                  completed ? "bg-green-400" : "bg-white/20"
                }`}
              />

              <p className="text-sm">
                Session {m} {completed ? "completed" : "pending"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}