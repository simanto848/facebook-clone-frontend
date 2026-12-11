"use client";

import React from "react";
import { X } from "lucide-react";

export interface ChatMessageEditInputProps {
  value: string;
  onChange: (value: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

export function ChatMessageEditInput({
  value,
  onChange,
  onSave,
  onCancel,
}: ChatMessageEditInputProps) {
  return (
    <div className="flex items-center gap-2 p-1 bg-[#1f2937] rounded-xl border border-blue-500/50">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent px-2 py-1 text-xs text-white outline-none"
        autoFocus
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSave();
          } else if (e.key === "Escape") {
            onCancel();
          }
        }}
      />
      <button
        onClick={onSave}
        className="px-2 py-1 text-[11px] bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-500 cursor-pointer"
      >
        Save
      </button>
      <button
        onClick={onCancel}
        className="p-1 text-slate-400 hover:text-white cursor-pointer"
      >
        <X size={14} />
      </button>
    </div>
  );
}
