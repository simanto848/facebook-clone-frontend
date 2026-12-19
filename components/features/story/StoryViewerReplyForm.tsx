"use client";

import React from "react";
import { Send } from "lucide-react";

interface StoryViewerReplyFormProps {
  authorName: string;
  replyText: string;
  onReplyTextChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function StoryViewerReplyForm({
  authorName,
  replyText,
  onReplyTextChange,
  onFocus,
  onBlur,
  onSubmit,
}: StoryViewerReplyFormProps) {
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2 pt-1">
      <input
        type="text"
        placeholder={`Reply to ${authorName}...`}
        value={replyText}
        onFocus={onFocus}
        onBlur={onBlur}
        onChange={(e) => onReplyTextChange(e.target.value)}
        className="flex-1 rounded-full bg-white/15 border border-white/20 px-3.5 py-1.5 text-xs text-white placeholder-white/60 outline-none focus:border-blue-400 focus:bg-white/20 transition"
      />
      {replyText.trim() && (
        <button
          type="submit"
          className="h-7 w-7 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white transition shrink-0 cursor-pointer shadow-md"
          title="Send reply"
        >
          <Send size={12} />
        </button>
      )}
    </form>
  );
}
