"use client";

import React from "react";
import { X } from "lucide-react";

export interface PostCommentsSearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
}

export function PostCommentsSearchBar({
  query,
  onQueryChange,
}: PostCommentsSearchBarProps) {
  return (
    <div className="mb-3 relative flex items-center">
      <input
        type="text"
        placeholder="Filter comments by user or keyword..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        className="w-full text-xs bg-[#0f172a] border border-[#1f2937] rounded-lg px-3 py-1.5 pr-7 text-white outline-none focus:border-blue-500"
      />
      {query && (
        <button
          type="button"
          onClick={() => onQueryChange("")}
          className="absolute right-2 text-slate-400 hover:text-white"
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
}
