"use client";

import React from "react";

export interface GroupsCategoryFilterBarProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function GroupsCategoryFilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
}: GroupsCategoryFilterBarProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
      {categories.map((cat) => {
        const isActive = selectedCategory === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
              isActive
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "bg-[#1e293b]/80 text-slate-300 hover:bg-[#334155] hover:text-white border border-[#334155]"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
