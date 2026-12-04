import React from "react";
import { ArrowUpDown, Flame, Calendar } from "lucide-react";

export type EventSortOption = "popular" | "date" | "name";

export interface EventSortBarProps {
  sortBy: EventSortOption;
  onSortChange: (sort: EventSortOption) => void;
  totalCount: number;
}

export default function EventSortBar({
  sortBy,
  onSortChange,
  totalCount,
}: EventSortBarProps) {
  return (
    <div className="flex items-center justify-between text-xs pt-1">
      <div className="flex items-center gap-1.5">
        <span className="text-slate-500 text-[11px] font-medium flex items-center gap-1">
          <ArrowUpDown size={12} />
          <span>Sort by:</span>
        </span>
        <button
          type="button"
          onClick={() => onSortChange("popular")}
          className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1 transition cursor-pointer ${
            sortBy === "popular"
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
              : "bg-[#111827] text-slate-400 hover:text-white border border-[#1f2937]"
          }`}
        >
          <Flame
            size={12}
            className={sortBy === "popular" ? "text-amber-400 fill-amber-400" : ""}
          />
          <span>Most Popular</span>
        </button>
        <button
          type="button"
          onClick={() => onSortChange("date")}
          className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1 transition cursor-pointer ${
            sortBy === "date"
              ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
              : "bg-[#111827] text-slate-400 hover:text-white border border-[#1f2937]"
          }`}
        >
          <Calendar size={12} />
          <span>Date</span>
        </button>
        <button
          type="button"
          onClick={() => onSortChange("name")}
          className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
            sortBy === "name"
              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
              : "bg-[#111827] text-slate-400 hover:text-white border border-[#1f2937]"
          }`}
        >
          Alphabetical
        </button>
      </div>
      <span className="text-[11px] text-slate-500 hidden sm:inline">
        Showing {totalCount} {totalCount === 1 ? "event" : "events"}
      </span>
    </div>
  );
}
