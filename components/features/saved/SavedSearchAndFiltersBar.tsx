"use client";

import React from "react";
import { Search, Users, X } from "lucide-react";

export interface SavedSearchAndFiltersBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedAuthor: string;
  onClearAuthor: () => void;
}

export function SavedSearchAndFiltersBar({
  searchQuery,
  onSearchChange,
  selectedAuthor,
  onClearAuthor,
}: SavedSearchAndFiltersBarProps) {
  return (
    <>
      {/* Search Input Bar */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search saved posts by keyword, content, or author..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#111827] border border-[#1f2937] text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500 transition shadow-inner"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {(selectedAuthor !== "all" || searchQuery) && (
        <div className="flex items-center gap-2 flex-wrap text-xs">
          {selectedAuthor !== "all" && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-300">
              <Users size={12} />
              <span>
                Author: <strong>{selectedAuthor}</strong>
              </span>
              <button
                onClick={onClearAuthor}
                className="text-slate-400 hover:text-white ml-0.5 cursor-pointer"
                title="Clear author filter"
              >
                <X size={12} />
              </button>
            </div>
          )}
          {searchQuery && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-600/20 border border-purple-500/40 text-purple-300">
              <span>Query: &quot;{searchQuery}&quot;</span>
              <button
                onClick={() => onSearchChange("")}
                className="text-slate-400 hover:text-white ml-0.5 cursor-pointer"
                title="Clear search"
              >
                <X size={12} />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
