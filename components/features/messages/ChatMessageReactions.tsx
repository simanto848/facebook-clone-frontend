"use client";

import React from "react";

interface ChatMessageReactionsProps {
  reactions: Record<string, number>;
  isMe: boolean;
}

export function ChatMessageReactions({ reactions, isMe }: ChatMessageReactionsProps) {
  return (
    <div className={`flex items-center gap-1 mt-0.5 ${isMe ? "justify-end" : "justify-start"}`}>
      {Object.entries(reactions).map(([emoji, count]) => (
        <span
          key={emoji}
          className="inline-flex items-center gap-1 rounded-full bg-[#1f2937] border border-blue-500/30 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs"
        >
          <span>{emoji}</span>
          <span className="text-[9px] text-blue-400">{count}</span>
        </span>
      ))}
    </div>
  );
}
