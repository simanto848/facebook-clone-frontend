"use client";

import React, { useState } from "react";
import { Smile, X } from "lucide-react";

export interface FeelingItem {
  emoji: string;
  label: string;
  type?: "feeling" | "activity";
}

const FEELINGS: FeelingItem[] = [
  { emoji: "😊", label: "Happy", type: "feeling" },
  { emoji: "🚀", label: "Excited", type: "feeling" },
  { emoji: "☕", label: "Relaxed", type: "feeling" },
  { emoji: "🎯", label: "Focused", type: "feeling" },
  { emoji: "💖", label: "Loved", type: "feeling" },
  { emoji: "🙏", label: "Grateful", type: "feeling" },
  { emoji: "💡", label: "Inspired", type: "feeling" },
  { emoji: "💪", label: "Productive", type: "feeling" },
  { emoji: "🔥", label: "Motivated", type: "feeling" },
  { emoji: "😴", label: "Tired", type: "feeling" },
];

const ACTIVITIES: FeelingItem[] = [
  { emoji: "✈️", label: "Traveling to", type: "activity" },
  { emoji: "🍕", label: "Eating", type: "activity" },
  { emoji: "☕", label: "Drinking coffee", type: "activity" },
  { emoji: "🎧", label: "Listening to", type: "activity" },
  { emoji: "🎬", label: "Watching", type: "activity" },
  { emoji: "📚", label: "Reading", type: "activity" },
  { emoji: "🎮", label: "Playing", type: "activity" },
  { emoji: "🎉", label: "Celebrating", type: "activity" },
  { emoji: "🏃", label: "Exercising", type: "activity" },
  { emoji: "💻", label: "Coding", type: "activity" },
];

export interface CreatePostFeelingPickerProps {
  feeling: FeelingItem | null;
  onSelectFeeling: (feeling: FeelingItem) => void;
}

export function CreatePostFeelingPicker({
  feeling,
  onSelectFeeling,
}: CreatePostFeelingPickerProps) {
  const [showFeelingPicker, setShowFeelingPicker] = useState(false);
  const [feelingTab, setFeelingTab] = useState<"feelings" | "activities">("feelings");

  const items = feelingTab === "feelings" ? FEELINGS : ACTIVITIES;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setShowFeelingPicker((prev) => !prev)}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
          feeling ? "bg-amber-500/20 text-amber-400" : "text-slate-400 hover:bg-[#1f2937]"
        }`}
        title="Add how you're feeling"
      >
        <Smile className="w-4 h-4 text-[#ffd166]" />
        <span className="hidden sm:inline">
          {feeling ? `${feeling.emoji} ${feeling.label}` : "Feeling"}
        </span>
      </button>

      {showFeelingPicker && (
        <div className="absolute left-0 bottom-full mb-2 w-64 rounded-2xl border border-[#1f2937] bg-[#111827] shadow-2xl p-2.5 z-30 animate-in fade-in zoom-in-95 space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Feeling / Activity
            </span>
            <button
              type="button"
              onClick={() => setShowFeelingPicker(false)}
              className="text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
            >
              <X size={13} />
            </button>
          </div>

          {/* Category switcher */}
          <div className="grid grid-cols-2 gap-1 p-0.5 bg-[#0f172a] rounded-lg border border-[#1f2937]/70">
            <button
              type="button"
              onClick={() => setFeelingTab("feelings")}
              className={`py-1 text-center text-xs font-semibold rounded-md transition cursor-pointer ${
                feelingTab === "feelings"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Feelings
            </button>
            <button
              type="button"
              onClick={() => setFeelingTab("activities")}
              className={`py-1 text-center text-xs font-semibold rounded-md transition cursor-pointer ${
                feelingTab === "activities"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Activities
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1 max-h-44 overflow-y-auto no-scrollbar pt-0.5">
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onSelectFeeling(item);
                  setShowFeelingPicker(false);
                }}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#1f2937] text-left text-xs text-slate-200 transition cursor-pointer"
              >
                <span className="text-base">{item.emoji}</span>
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
