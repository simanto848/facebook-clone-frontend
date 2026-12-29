"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";

interface PageDetailBackBarProps {
  onBack: () => void;
  label?: string;
}

export function PageDetailBackBar({ onBack, label = "Official Page" }: PageDetailBackBarProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onBack}
        className="h-9 w-9 rounded-full border border-[#1f2937] bg-[#111827]/60 flex items-center justify-center text-slate-300 hover:text-white transition cursor-pointer"
      >
        <ArrowLeft size={16} />
      </button>
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </span>
    </div>
  );
}
