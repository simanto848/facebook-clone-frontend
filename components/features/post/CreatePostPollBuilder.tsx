"use client";

import React from "react";
import { Clock, Plus, Trash2 } from "lucide-react";

export type PollDurationOption = "1d" | "3d" | "7d" | "never";

const DURATION_OPTIONS: { id: PollDurationOption; label: string }[] = [
  { id: "1d", label: "24 Hours" },
  { id: "3d", label: "3 Days" },
  { id: "7d", label: "1 Week" },
  { id: "never", label: "No Limit" },
];

export interface CreatePostPollBuilderProps {
  pollQuestion: string;
  onQuestionChange: (q: string) => void;
  pollOptions: string[];
  onOptionChange: (index: number, value: string) => void;
  onAddOption: () => void;
  onRemoveOption: (index: number) => void;
  pollDuration: PollDurationOption;
  onDurationChange: (duration: PollDurationOption) => void;
}

export function CreatePostPollBuilder({
  pollQuestion,
  onQuestionChange,
  pollOptions,
  onOptionChange,
  onAddOption,
  onRemoveOption,
  pollDuration,
  onDurationChange,
}: CreatePostPollBuilderProps) {
  return (
    <div className="rounded-xl border border-[#1f2937] bg-[#0f172a]/50 p-4 space-y-3">
      <span className="text-xs font-bold text-slate-300">Create a Poll</span>
      <input
        type="text"
        placeholder="Question (e.g. Which framework do you prefer?)"
        value={pollQuestion}
        onChange={(e) => onQuestionChange(e.target.value)}
        className="w-full rounded-lg border border-[#1f2937] bg-[#111827] px-3 py-2 text-xs text-white outline-none focus:border-blue-500 font-semibold"
      />
      <div className="space-y-2">
        {pollOptions.map((opt, idx) => (
          <div key={idx} className="flex gap-2 items-center">
            <input
              type="text"
              placeholder={`Option ${idx + 1}`}
              value={opt}
              onChange={(e) => onOptionChange(idx, e.target.value)}
              className="flex-1 rounded-lg border border-[#1f2937] bg-[#111827] px-3 py-1.5 text-xs text-slate-200 outline-none"
            />
            {pollOptions.length > 2 && (
              <button
                type="button"
                onClick={() => onRemoveOption(idx)}
                className="text-red-400 hover:text-red-500 p-1"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onAddOption}
          className="flex items-center gap-1 text-[11px] font-bold text-blue-400 hover:text-blue-500"
        >
          <Plus size={12} /> Add Option
        </button>
        <span className="text-[10px] text-slate-400 font-medium">
          {pollOptions.filter((o) => o.trim()).length} options configured
        </span>
      </div>

      <div className="pt-2 border-t border-[#1f2937]/70 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-300">
            <Clock size={12} className="text-blue-400" /> Poll Duration:
          </span>
          <span className="text-[10px] text-blue-400 font-medium">
            {pollDuration === "1d" && "Ends in 24 hours"}
            {pollDuration === "3d" && "Ends in 3 days"}
            {pollDuration === "7d" && "Ends in 7 days"}
            {pollDuration === "never" && "No expiration"}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {DURATION_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onDurationChange(item.id)}
              className={`py-1 px-2 rounded-lg text-[10px] font-semibold transition-all text-center ${
                pollDuration === item.id
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-500/30"
                  : "bg-[#111827] text-slate-400 hover:text-slate-200 border border-[#1f2937]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
