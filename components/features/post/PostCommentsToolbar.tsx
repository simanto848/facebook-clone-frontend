"use client";

import React from "react";
import { Search } from "lucide-react";

const QUICK_EMOJIS = ["❤️", "👍", "🔥", "😂", "👏", "🎉", "🚀", "💯"];

interface PostCommentsToolbarProps {
  commentCount: number;
  showSearch: boolean;
  onToggleSearch: () => void;
  sortBy: "newest" | "top";
  onSortChange: (sort: "newest" | "top") => void;
  onQuickEmoji: (emoji: string) => void;
}

export function PostCommentsToolbar({
  commentCount,
  showSearch,
  onToggleSearch,
  sortBy,
  onSortChange,
  onQuickEmoji,
}: PostCommentsToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-2 mb-2.5">
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar text-xs">
        <span className="text-[10px] text-slate-500 font-medium shrink-0">Quick react:</span>
        {QUICK_EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => onQuickEmoji(emoji)}
            className="px-2 py-0.5 rounded-full bg-[#1f2937]/70 hover:bg-[#1f2937] hover:scale-110 active:scale-95 text-xs transition cursor-pointer border border-[#374151]/40"
            title={`Insert ${emoji}`}
          >
            {emoji}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-[10px] shrink-0 text-slate-400">
        {commentCount > 2 && (
          <button
            type="button"
            onClick={onToggleSearch}
            className={`p-1 rounded hover:bg-[#1f2937] transition cursor-pointer ${showSearch ? "text-blue-400" : "text-slate-400"}`}
            title="Search comments"
          >
            <Search size={12} />
          </button>
        )}

        {commentCount > 1 && (
          <>
            <button
              type="button"
              onClick={() => onSortChange("newest")}
              className={`px-1.5 py-0.5 rounded transition ${sortBy === "newest" ? "text-blue-400 font-bold" : "hover:text-white"}`}
            >
              Newest
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onSortChange("top")}
              className={`px-1.5 py-0.5 rounded transition ${sortBy === "top" ? "text-blue-400 font-bold" : "hover:text-white"}`}
            >
              Top
            </button>
          </>
        )}
      </div>
    </div>
  );
}
