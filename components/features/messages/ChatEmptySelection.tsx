"use client";

import React from "react";
import { MessageSquare } from "lucide-react";

export function ChatEmptySelection() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[#111827] text-slate-400 p-6 text-center">
      <div className="h-16 w-16 rounded-full bg-[#1f2937] flex items-center justify-center text-slate-500 mb-4 border border-[#374151]/30">
        <MessageSquare size={32} />
      </div>
      <h3 className="text-lg font-bold text-white mb-1">No Chat Selected</h3>
      <p className="text-sm text-slate-400 max-w-xs">
        Choose a conversation from the sidebar or start a new message thread.
      </p>
    </div>
  );
}
