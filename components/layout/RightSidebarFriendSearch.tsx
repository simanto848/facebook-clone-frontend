"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface RightSidebarFriendSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  matchCount: number;
}

export function RightSidebarFriendSearch({
  query,
  onQueryChange,
  matchCount,
}: RightSidebarFriendSearchProps) {
  return (
    <>
      {/* Search Friends Input */}
      <div className="mt-3 relative">
        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search friends..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="w-full bg-[#111827] border border-[#232d42] rounded-xl pl-8 pr-7 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            title="Clear search query"
          >
            <X size={12} />
          </button>
        )}
      </div>

      {/* Clear Search and Match Count Bar */}
      {query.trim() && (
        <div className="flex items-center justify-between text-[11px] pt-1.5 px-0.5 text-slate-400">
          <span>
            Found <strong className="text-blue-400">{matchCount}</strong>{" "}
            {matchCount === 1 ? "contact" : "contacts"}
          </span>
          <button
            type="button"
            onClick={() => onQueryChange("")}
            className="text-blue-400 hover:text-blue-300 hover:underline font-medium text-[11px] transition cursor-pointer"
          >
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
