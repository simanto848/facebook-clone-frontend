"use client";

import React from "react";

interface CreatePostVideoFieldProps {
  videoUrl: string;
  onChange: (value: string) => void;
}

export function CreatePostVideoField({
  videoUrl,
  onChange,
}: CreatePostVideoFieldProps) {
  return (
    <div className="rounded-xl border border-[#1f2937] bg-[#0f172a]/50 p-4 space-y-3">
      <span className="text-xs font-bold text-slate-300">Video Upload</span>
      <input
        type="text"
        placeholder="Paste mp4 video URL (or leave blank for mock video)..."
        value={videoUrl}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[#1f2937] bg-[#111827] px-3 py-2 text-xs text-white outline-none focus:border-blue-500"
      />
    </div>
  );
}
