"use client";

import React from "react";
import { X } from "lucide-react";

const FEELING_OPTIONS = [
  { emoji: "😊", label: "Happy" },
  { emoji: "🔥", label: "Motivated" },
  { emoji: "💻", label: "Coding" },
  { emoji: "🚀", label: "Launching" },
  { emoji: "🎉", label: "Celebrating" },
  { emoji: "☕", label: "Caffeinated" },
  { emoji: "📚", label: "Learning" },
  { emoji: "🎧", label: "Listening" },
];

export interface ModalFeelingDrawerProps {
  selectedFeeling: { emoji: string; label: string } | null;
  onSelect: (feeling: { emoji: string; label: string }) => void;
  onClose: () => void;
}

export function ModalFeelingDrawer({
  selectedFeeling,
  onSelect,
  onClose,
}: ModalFeelingDrawerProps) {
  return (
    <div className="p-3 rounded-xl border border-slate-700 bg-slate-900/90 shadow-xl space-y-2 animate-in fade-in duration-150">
      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
        <span>How are you feeling right now?</span>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-white"
        >
          <X size={12} />
        </button>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {FEELING_OPTIONS.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onSelect(item)}
            className={`flex items-center gap-1.5 p-1.5 rounded-lg border transition text-left cursor-pointer ${
              selectedFeeling?.label === item.label
                ? "bg-amber-500/20 border-amber-400/50 text-amber-300 font-bold"
                : "bg-slate-800/80 border-slate-700/60 hover:bg-slate-800 text-slate-200"
            }`}
          >
            <span className="text-sm">{item.emoji}</span>
            <span className="text-[10px] truncate">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
