"use client";

import React from "react";
import { BookOpen, MessageSquare } from "lucide-react";

interface SupportTabsNavProps {
  activeTab: "knowledgebase" | "tickets";
  onTabChange: (tab: "knowledgebase" | "tickets") => void;
  activeTicketsCount: number;
}

export default function SupportTabsNav({
  activeTab,
  onTabChange,
  activeTicketsCount,
}: SupportTabsNavProps) {
  return (
    <div className="flex items-center gap-2 border-b border-[#1f2937] pb-3">
      <button
        onClick={() => onTabChange("knowledgebase")}
        className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
          activeTab === "knowledgebase"
            ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
            : "bg-[#111827] text-slate-400 hover:text-white border border-[#1f2937]"
        }`}
      >
        <BookOpen size={14} />
        <span>Help Center & FAQ</span>
      </button>
      <button
        onClick={() => onTabChange("tickets")}
        className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
          activeTab === "tickets"
            ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
            : "bg-[#111827] text-slate-400 hover:text-white border border-[#1f2937]"
        }`}
      >
        <MessageSquare size={14} />
        <span>My Support Tickets</span>
        <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white font-bold">
          {activeTicketsCount} Active
        </span>
      </button>
    </div>
  );
}
