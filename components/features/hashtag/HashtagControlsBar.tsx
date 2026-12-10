"use client";

import React from "react";
import Link from "next/link";
import {
  Clock,
  FileText,
  Flame,
  Hash,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Search,
  TrendingUp,
  X,
} from "lucide-react";

export interface HashtagControlsBarProps {
  tag: string;
  postCount: number;
  mediaFilter: "all" | "media" | "text";
  onMediaFilterChange: (filter: "all" | "media" | "text") => void;
  sortBy: "top" | "latest";
  onSortChange: (sort: "top" | "latest") => void;
  viewMode: "feed" | "grid";
  onViewModeChange: (mode: "feed" | "grid") => void;
  tagSearchQuery: string;
  onTagSearchChange: (query: string) => void;
  hashtagSuggestions: any[];
  onClearSuggestions: () => void;
}

export function HashtagControlsBar({
  tag,
  postCount,
  mediaFilter,
  onMediaFilterChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  tagSearchQuery,
  onTagSearchChange,
  hashtagSuggestions,
  onClearSuggestions,
}: HashtagControlsBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1f2937] pb-3">
      <div className="flex items-center gap-2">
        <Flame size={16} className="text-blue-400" />
        <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
          #{tag} Posts ({postCount})
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Media format pills */}
        <div className="flex items-center gap-1 bg-[#111827] border border-[#1f2937] rounded-xl p-1 text-xs">
          <button
            type="button"
            onClick={() => onMediaFilterChange("all")}
            className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              mediaFilter === "all"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => onMediaFilterChange("media")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              mediaFilter === "media"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <ImageIcon size={12} />
            <span>Media</span>
          </button>
          <button
            type="button"
            onClick={() => onMediaFilterChange("text")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              mediaFilter === "text"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <FileText size={12} />
            <span>Text</span>
          </button>
        </div>

        {/* Sort pills */}
        <div className="flex items-center gap-1 bg-[#111827] border border-[#1f2937] rounded-xl p-1 text-xs">
          <button
            type="button"
            onClick={() => onSortChange("latest")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
              sortBy === "latest"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Clock size={12} />
            <span>Latest</span>
          </button>
          <button
            type="button"
            onClick={() => onSortChange("top")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
              sortBy === "top"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <TrendingUp size={12} />
            <span>Top</span>
          </button>
        </div>

        {/* View Mode Switcher (Feed vs Grid) */}
        <div className="flex items-center gap-0.5 bg-[#111827] border border-[#1f2937] rounded-xl p-1 text-xs">
          <button
            type="button"
            onClick={() => onViewModeChange("feed")}
            className={`p-1.5 rounded-lg transition cursor-pointer ${
              viewMode === "feed" ? "bg-blue-600 text-white shadow-xs" : "text-slate-400 hover:text-white"
            }`}
            title="Feed List View"
          >
            <List size={14} />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            className={`p-1.5 rounded-lg transition cursor-pointer ${
              viewMode === "grid" ? "bg-blue-600 text-white shadow-xs" : "text-slate-400 hover:text-white"
            }`}
            title="Media Grid View"
          >
            <LayoutGrid size={14} />
          </button>
        </div>

        {/* Search in topic */}
        <div className="relative">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder={`Search #${tag}...`}
            value={tagSearchQuery}
            onChange={(e) => onTagSearchChange(e.target.value)}
            className="pl-7 pr-6 py-1 rounded-xl bg-[#111827] border border-[#1f2937] text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500 transition w-36 sm:w-44"
          />
          {tagSearchQuery && (
            <button
              type="button"
              onClick={() => onTagSearchChange("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X size={12} />
            </button>
          )}

          {hashtagSuggestions.length > 0 && (
            <div className="absolute right-0 top-full mt-1.5 w-48 rounded-xl bg-[#0f172a] border border-[#1f2937] shadow-xl z-20 overflow-hidden py-1">
              <div className="px-2.5 py-1 text-[10px] uppercase tracking-wider text-slate-400 font-bold border-b border-[#1f2937]/50">
                Related Tags
              </div>
              {hashtagSuggestions.map((s: any) => {
                const name = (s.name || s.tag || s).replace(/^#/, "");
                return (
                  <Link
                    key={name}
                    href={`/hashtag/${encodeURIComponent(name)}`}
                    onClick={() => {
                      onTagSearchChange("");
                      onClearSuggestions();
                    }}
                    className="flex items-center justify-between px-3 py-1.5 text-xs text-slate-300 hover:bg-[#1f2937] hover:text-white transition"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <Hash size={12} className="text-blue-400 shrink-0" />
                      <span className="truncate">{name}</span>
                    </span>
                    {s.count && <span className="text-[10px] text-slate-500">{s.count}</span>}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
