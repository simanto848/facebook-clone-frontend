import React from "react";

export interface EventCategoryPill {
  id: string;
  label: string;
  count: number;
}

export interface EventCategoryFilterBarProps {
  pills: EventCategoryPill[];
  activeFilter: string;
  onChange: (filterId: string) => void;
}

export default function EventCategoryFilterBar({
  pills,
  activeFilter,
  onChange,
}: EventCategoryFilterBarProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
      {pills.map((pill) => (
        <button
          key={pill.id}
          type="button"
          onClick={() => onChange(pill.id)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap ${
            activeFilter === pill.id
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
              : "bg-[#111827] text-slate-400 hover:text-white hover:bg-[#1f2937] border border-[#1f2937]"
          }`}
        >
          <span>{pill.label}</span>
          <span
            className={`px-1.5 py-0.2 rounded-full text-[10px] ${
              activeFilter === pill.id
                ? "bg-white/20 text-white font-bold"
                : "bg-slate-800 text-slate-400"
            }`}
          >
            {pill.count}
          </span>
        </button>
      ))}
    </div>
  );
}
