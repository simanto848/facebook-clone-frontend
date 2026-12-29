"use client";

import React from "react";

interface ChatDateSeparatorProps {
  label?: string;
}

export function ChatDateSeparator({ label = "Active Thread" }: ChatDateSeparatorProps) {
  return (
    <div className="mb-6 flex justify-center">
      <span className="rounded-full bg-[#1f2937]/50 border border-[#374151]/30 px-4 py-1 text-xs text-slate-400">
        {label}
      </span>
    </div>
  );
}
