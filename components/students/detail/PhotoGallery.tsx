"use client";

export default function PhotoGallery({ photos }: any) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
      <h3 className="mb-4 font-semibold">Photos</h3>

      <div className="grid grid-cols-2 gap-4">
        {photos.map((src: string, i: number) => (
          <div key={i} className="h-24 bg-black/30 rounded-lg border border-white/10 flex items-center justify-center text-xs text-gray-400">
            Image
          </div>
        ))}
      </div>
    </div>
  );
}