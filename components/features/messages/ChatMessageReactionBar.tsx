"use client";

import React from "react";

const REACTION_EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "😡"];

export interface ChatMessageReactionBarProps {
  isMe: boolean;
  onReact: (emoji: string) => void;
}

export function ChatMessageReactionBar({ isMe, onReact }: ChatMessageReactionBarProps) {
  return (
    <div
      className={`absolute -top-9 z-20 flex items-center gap-1 rounded-full bg-[#1f2937] border border-blue-500/30 p-1 shadow-xl animate-in fade-in zoom-in-90 duration-150 ${
        isMe ? "right-2" : "left-10"
      }`}
    >
      {REACTION_EMOJIS.map((emoji) => (
        <button
          key={emoji}
          onClick={() => onReact(emoji)}
          className="p-1 hover:scale-125 transition cursor-pointer text-sm"
          title={`React with ${emoji}`}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
