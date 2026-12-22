"use client";

import React from "react";

interface StoryTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}

export function StoryTextEditor({
  value,
  onChange,
  maxLength = 200,
}: StoryTextEditorProps) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-300 block">Story Text</label>
        <span className="text-[10px] text-slate-400">
          {value.length}/{maxLength}
        </span>
      </div>
      <textarea
        placeholder="What is on your mind? Share a thought, announcement, or quote..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        className="w-full h-24 rounded-xl border border-[#374151] bg-[#1f2937] p-3 text-xs text-white outline-none resize-none focus:border-blue-500"
        required
      />
    </div>
  );
}
