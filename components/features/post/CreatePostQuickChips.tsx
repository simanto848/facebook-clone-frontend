"use client";

import React from "react";
import type { FeelingItem } from "./CreatePostFeelingPicker";

const QUICK_CHIPS: FeelingItem[] = [
  { emoji: "😊", label: "Happy", type: "feeling" },
  { emoji: "🚀", label: "Excited", type: "feeling" },
  { emoji: "☕", label: "Coffee break", type: "activity" },
  { emoji: "✈️", label: "Traveling", type: "activity" },
  { emoji: "🎧", label: "Listening", type: "activity" },
  { emoji: "🎉", label: "Celebrating", type: "activity" },
];

export interface CreatePostQuickChipsProps {
  onSelect: (chip: FeelingItem) => void;
}

export function CreatePostQuickChips({ onSelect }: CreatePostQuickChipsProps) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar">
      {QUICK_CHIPS.map((chip) => (
        <button
          key={chip.label}
          type="button"
          onClick={() => onSelect(chip)}
          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium text-slate-300 bg-[#1e293b] hover:bg-slate-700 border border-slate-700/60 transition cursor-pointer shrink-0"
        >
          <span>{chip.emoji}</span>
          <span>{chip.label}</span>
        </button>
      ))}
    </div>
  );
}
