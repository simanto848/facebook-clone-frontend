"use client";

import React from "react";

export function ChatInfoVideosTab() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="h-24 rounded-lg bg-[#1f2937]/50 border border-[#374151]/30 flex items-center justify-center text-slate-500 hover:text-slate-400 transition cursor-pointer"
        >
          <span className="text-xs">Mock Video Preview {item}</span>
        </div>
      ))}
    </div>
  );
}
