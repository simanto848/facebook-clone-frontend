"use client";

import React from "react";
import { Smile } from "lucide-react";

const QUICK_EMOJIS = ["😀", "😂", "😍", "🔥", "🎉", "👍", "❤️", "👏", "🙏", "💯"];

export interface ChatEmojiPickerPopoverProps {
  isOpen: boolean;
  onToggle: () => void;
  onSelectEmoji: (emoji: string) => void;
}

export function ChatEmojiPickerPopover({
  isOpen,
  onToggle,
  onSelectEmoji,
}: ChatEmojiPickerPopoverProps) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className={`transition p-1 cursor-pointer ${
          isOpen ? "text-yellow-400" : "text-slate-400 hover:text-white"
        }`}
        title="Insert emoji"
      >
        <Smile size={20} />
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 p-2 bg-[#111827] border border-[#374151] rounded-2xl shadow-2xl flex items-center gap-1.5 z-50 animate-in fade-in slide-in-from-bottom-1">
          {QUICK_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => onSelectEmoji(emoji)}
              className="hover:scale-125 transition-transform text-lg p-1 cursor-pointer"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
