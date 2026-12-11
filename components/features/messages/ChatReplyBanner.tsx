"use client";

import React from "react";
import { Reply, X } from "lucide-react";

export interface ChatReplyBannerProps {
  sender: string;
  text: string;
  onCancel: () => void;
}

export function ChatReplyBanner({ sender, text, onCancel }: ChatReplyBannerProps) {
  return (
    <div className="mb-2 px-3 py-1.5 rounded-xl bg-[#162032] border border-blue-500/40 flex items-center justify-between animate-in fade-in duration-150">
      <div className="flex items-center gap-2 min-w-0">
        <Reply size={13} className="text-blue-400 shrink-0" />
        <div className="min-w-0 text-xs">
          <span className="font-semibold text-blue-400">Replying to {sender}: </span>
          <span className="text-slate-300 italic truncate max-w-xs inline-block align-bottom">
            {text}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={onCancel}
        className="p-1 text-slate-400 hover:text-white rounded-md transition cursor-pointer"
        title="Cancel reply"
      >
        <X size={14} />
      </button>
    </div>
  );
}
