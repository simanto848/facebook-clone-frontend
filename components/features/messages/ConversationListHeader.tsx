"use client";

import React from "react";
import { Users } from "lucide-react";

interface ConversationListHeaderProps {
  onCreateGroup: () => void;
}

export function ConversationListHeader({ onCreateGroup }: ConversationListHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-white">Messages</h1>

      <button
        onClick={onCreateGroup}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white border border-blue-500/30 transition text-xs font-bold cursor-pointer"
        title="Create new group chat"
      >
        <Users size={14} />
        <span>+ Group</span>
      </button>
    </div>
  );
}
