"use client";

import React from "react";

interface ChatCallMessageBadgeProps {
  text: string;
  time: string;
}

export function ChatCallMessageBadge({ text, time }: ChatCallMessageBadgeProps) {
  return (
    <div className="flex flex-col items-center justify-center my-2">
      <div className="flex items-center gap-2 rounded-full bg-[#1f2937]/80 border border-[#374151]/50 px-4 py-1.5 text-xs text-slate-300 shadow-xs">
        <span>{text}</span>
        <span className="text-[10px] text-slate-500">• {time}</span>
      </div>
    </div>
  );
}
