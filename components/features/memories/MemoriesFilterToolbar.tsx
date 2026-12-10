"use client";

import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui";

export interface MemoriesFilterToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedYear: string;
  onSelectYear: (year: string) => void;
  availableYears: number[];
}

export function MemoriesFilterToolbar({
  searchQuery,
  onSearchChange,
  selectedYear,
  onSelectYear,
  availableYears,
}: MemoriesFilterToolbarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-center">
      <div className="flex-1 w-full">
        <Input
          placeholder="Search memories by keyword, friend, or year..."
          leftIcon={<Search size={16} />}
          clearable
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="bg-[#111827] border-[#1f2937] text-xs py-2.5"
        />
      </div>
      <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
        <button
          type="button"
          onClick={() => onSelectYear("all")}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
            selectedYear === "all"
              ? "bg-purple-600 text-white shadow-xs"
              : "bg-[#111827] border border-[#1f2937] text-slate-400 hover:text-white"
          }`}
        >
          All Years
        </button>
        {availableYears.map((yr) => (
          <button
            key={yr}
            type="button"
            onClick={() => onSelectYear(selectedYear === String(yr) ? "all" : String(yr))}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              selectedYear === String(yr)
                ? "bg-purple-600 text-white shadow-xs"
                : "bg-[#111827] border border-[#1f2937] text-slate-400 hover:text-white"
            }`}
          >
            {yr}
          </button>
        ))}
      </div>
    </div>
  );
}
