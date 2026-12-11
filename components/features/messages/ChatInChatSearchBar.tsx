"use client";

import React from "react";
import { Search, X } from "lucide-react";

export type InChatSenderFilter = "all" | "me" | "them";

export interface ChatInChatSearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  senderFilter: InChatSenderFilter;
  onSenderFilterChange: (filter: InChatSenderFilter) => void;
  matchCount: number;
  onClose: () => void;
}

export function ChatInChatSearchBar({
  query,
  onQueryChange,
  senderFilter,
  onSenderFilterChange,
  matchCount,
  onClose,
}: ChatInChatSearchBarProps) {
  return (
    <div className="px-4 py-2.5 bg-[#162032] border-b border-[#1f2937] flex flex-col sm:flex-row sm:items-center gap-2 animate-in fade-in slide-in-from-top-1 duration-150">
      <div className="flex-1 flex items-center gap-2">
        <Search size={15} className="text-slate-400 shrink-0" />
        <input
          type="text"
          autoFocus
          placeholder="Search messages in this conversation..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="flex-1 bg-transparent text-xs text-white placeholder:text-slate-500 outline-none"
        />
        {query && (
          <button
            onClick={() => onQueryChange("")}
            className="p-1 text-slate-400 hover:text-white cursor-pointer"
            title="Clear search query"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* Sender filter chips & match count */}
      <div className="flex items-center gap-2 text-[11px] self-end sm:self-auto flex-wrap">
        <div className="flex items-center gap-1 rounded-lg bg-[#0f172a] p-0.5 border border-[#1f2937]">
          {(
            [
              { id: "all", label: "All" },
              { id: "me", label: "Me" },
              { id: "them", label: "Them" },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onSenderFilterChange(f.id)}
              className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition cursor-pointer ${
                senderFilter === f.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <span className="font-medium text-slate-300">
          {matchCount} match{matchCount === 1 ? "" : "es"}
        </span>

        <button
          onClick={onClose}
          className="px-2.5 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 text-xs font-medium cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
