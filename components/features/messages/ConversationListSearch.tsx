"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface ConversationListSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  matchCount: number;
}

export function ConversationListSearch({
  query,
  onQueryChange,
  matchCount,
}: ConversationListSearchProps) {
  return (
    <>
      <div className="flex items-center rounded-xl bg-[#1f2937] px-4 relative">
        <Search size={16} className="text-slate-400 shrink-0" />
        <input
          type="text"
          placeholder="Search conversations..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none"
        />
        {query && (
          <button
            onClick={() => onQueryChange("")}
            className="text-slate-400 hover:text-white transition p-1"
            title="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {query.trim() && (
        <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-0.5">
          <span>
            Found <strong className="text-blue-400">{matchCount}</strong> conversation
            {matchCount === 1 ? "" : "s"}
          </span>
          <button
            type="button"
            onClick={() => onQueryChange("")}
            className="text-xs text-rose-400 hover:underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}
    </>
  );
}
