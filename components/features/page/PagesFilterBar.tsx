"use client";

import React from "react";
import { ArrowUpDown } from "lucide-react";

interface PagesFilterBarProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  sortBy: "popular" | "name";
  onSortChange: (sort: "popular" | "name") => void;
}

export function PagesFilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
}: PagesFilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(isSelected && cat !== "All" ? "All" : cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
                  : "bg-[#1e293b] text-slate-400 hover:text-slate-200 hover:bg-[#334155]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto text-xs">
        <ArrowUpDown size={12} className="text-slate-400" />
        <span className="text-[11px] text-slate-500 font-medium">Sort:</span>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as "popular" | "name")}
          className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2.5 py-1 outline-none cursor-pointer focus:border-blue-500"
        >
          <option value="popular">Most Popular</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </div>
    </div>
  );
}
