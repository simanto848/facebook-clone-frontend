"use client";

import React from "react";
import type { ConversationFilterTab } from "./ConversationFilterPills";

interface ConversationEmptyStateProps {
  searchQuery: string;
  filterTab: ConversationFilterTab;
}

export function ConversationEmptyState({
  searchQuery,
  filterTab,
}: ConversationEmptyStateProps) {
  return (
    <div className="p-8 text-center text-slate-400 space-y-2">
      <p className="text-xs font-semibold text-slate-300">No conversations found</p>
      <p className="text-[11px] text-slate-500">
        {searchQuery
          ? `No messages or friends match "${searchQuery}".`
          : filterTab === "unread"
          ? "You're all caught up! No unread conversations."
          : filterTab === "online"
          ? "None of your friends are currently active."
          : filterTab === "archived"
          ? "No archived conversations."
          : "Search for friends or send a message to start chatting."}
      </p>
    </div>
  );
}
