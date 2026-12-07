"use client";

import React from "react";
import { Clock, Flame, Search, X } from "lucide-react";

export interface GroupFeedToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: "latest" | "popular";
  onSortChange: (sort: "latest" | "popular") => void;
}

export function GroupFeedToolbar({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
}: GroupFeedToolbarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-[#111827] p-3 rounded-2xl border border-[#1f2937]">
      <div className="relative flex-1">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search posts in this guild..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-[#1e293b]/60 border border-[#334155] rounded-xl pl-8 pr-8 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X size={13} />
          </button>
        )}
      </div>

      <div className="flex items-center gap-1.5 self-end sm:self-auto">
        <span className="text-[11px] text-slate-400 font-medium mr-1">Sort:</span>
        <button
          type="button"
          onClick={() => onSortChange("latest")}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
            sortBy === "latest"
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-[#1e293b] text-slate-300 hover:text-white"
          }`}
        >
          <Clock size={12} />
          Latest
        </button>
        <button
          type="button"
          onClick={() => onSortChange("popular")}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
            sortBy === "popular"
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-[#1e293b] text-slate-300 hover:text-white"
          }`}
        >
          <Flame size={12} />
          Popular
        </button>
      </div>
    </div>
  );
}
