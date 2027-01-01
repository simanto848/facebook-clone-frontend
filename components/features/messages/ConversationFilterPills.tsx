"use client";

import React from "react";
import { CheckCheck } from "lucide-react";

export type ConversationFilterTab = "all" | "unread" | "online" | "groups" | "muted" | "archived";

interface ConversationFilterPillsProps {
  activeTab: ConversationFilterTab;
  onSelectTab: (tab: ConversationFilterTab) => void;
  counts: {
    all: number;
    unread: number;
    online: number;
    groups: number;
    muted: number;
    archived: number;
  };
  onMarkAllRead: () => void;
}

export function ConversationFilterPills({
  activeTab,
  onSelectTab,
  counts,
  onMarkAllRead,
}: ConversationFilterPillsProps) {
  const tabs: { id: ConversationFilterTab; label: string; count: number }[] = [
    { id: "all", label: "All", count: counts.all },
    { id: "unread", label: "Unread", count: counts.unread },
    { id: "online", label: "Online", count: counts.online },
    { id: "groups", label: "Groups", count: counts.groups },
    { id: "muted", label: "Muted", count: counts.muted },
    { id: "archived", label: "Archived", count: counts.archived },
  ];

  return (
    <div className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-1.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-[#1f2937]/70 text-slate-400 hover:text-white hover:bg-[#1f2937]"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-slate-700 text-slate-400"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {counts.unread > 0 && (
        <button
          type="button"
          onClick={onMarkAllRead}
          className="flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 transition font-medium whitespace-nowrap px-1 cursor-pointer"
          title="Mark all conversations as read"
        >
          <CheckCheck size={13} />
          <span>Read all</span>
        </button>
      )}
    </div>
  );
}
