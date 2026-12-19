"use client";

import React from "react";

export type TicketStatusFilter = "all" | "open" | "in_review" | "resolved";

interface TicketFilterItem {
  id: TicketStatusFilter;
  label: string;
  count: number;
}

interface SupportTicketFilterPillsProps {
  activeFilter: TicketStatusFilter;
  onSelectFilter: (filter: TicketStatusFilter) => void;
  counts: {
    all: number;
    open: number;
    in_review: number;
    resolved: number;
  };
}

export default function SupportTicketFilterPills({
  activeFilter,
  onSelectFilter,
  counts,
}: SupportTicketFilterPillsProps) {
  const pills: TicketFilterItem[] = [
    { id: "all", label: "All Tickets", count: counts.all },
    { id: "open", label: "Open", count: counts.open },
    { id: "in_review", label: "In Review", count: counts.in_review },
    { id: "resolved", label: "Resolved", count: counts.resolved },
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      {pills.map((pill) => (
        <button
          key={pill.id}
          onClick={() => onSelectFilter(pill.id)}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition cursor-pointer ${
            activeFilter === pill.id
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-[#111827] text-slate-400 hover:text-white border border-[#1f2937]"
          }`}
        >
          <span>{pill.label}</span>
          <span
            className={`text-[10px] px-1.5 py-0.2 rounded-full ${
              activeFilter === pill.id ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400"
            }`}
          >
            {pill.count}
          </span>
        </button>
      ))}
    </div>
  );
}
