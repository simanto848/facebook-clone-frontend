"use client";

import React from "react";
import { Sparkles } from "lucide-react";

interface PostTldrBoxProps {
  wordCount: number;
  readingTimeMin: number;
  points: string[];
}

export function PostTldrBox({
  wordCount,
  readingTimeMin,
  points,
}: PostTldrBoxProps) {
  return (
    <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-1.5 animate-in fade-in duration-150">
      <div className="flex items-center justify-between text-[11px] font-bold text-purple-300">
        <span className="flex items-center gap-1">
          <Sparkles size={12} />
          <span>Key Takeaways</span>
        </span>
        <span className="text-[10px] text-slate-400 font-normal">
          {wordCount} words • ~{readingTimeMin} min read
        </span>
      </div>
      <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
        {points.map((point, idx) => (
          <li key={idx} className="leading-relaxed">
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
