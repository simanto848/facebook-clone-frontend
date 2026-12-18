"use client";

import React from "react";
import { Compass } from "lucide-react";

export interface GroupsResultsHeaderProps {
  title: string;
  resultsCount: number;
  sortBy: "members" | "az" | "za";
  onSortChange: (sort: "members" | "az") => void;
}

export function GroupsResultsHeader({
  title,
  resultsCount,
  sortBy,
  onSortChange,
}: GroupsResultsHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-[#1f2937] pb-3">
      <div className="flex items-center gap-2">
        <Compass size={16} className="text-blue-400" />
        <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
          {title}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-400">{resultsCount} results</span>
        <div className="flex items-center bg-[#1e293b] p-0.5 rounded-lg border border-[#334155] text-xs">
          <button
            type="button"
            onClick={() => onSortChange("members")}
            className={`px-2 py-0.5 rounded text-[11px] font-medium transition cursor-pointer ${
              sortBy === "members" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
            }`}
            title="Sort by Popularity / Members"
          >
            Popular
          </button>
          <button
            type="button"
            onClick={() => onSortChange("az")}
            className={`px-2 py-0.5 rounded text-[11px] font-medium transition cursor-pointer ${
              sortBy === "az" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
            }`}
            title="Sort Alphabetically A-Z"
          >
            A-Z
          </button>
        </div>
      </div>
    </div>
  );
}
