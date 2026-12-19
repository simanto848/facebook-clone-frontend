"use client";

import React from "react";

const QUICK_EMOJIS = ["❤️", "🔥", "😂", "😮", "😢", "👏"];
const QUICK_REPLY_PRESETS = ["🔥 Fire!", "🙌 Love this!", "👏 Great shot!", "😂 So funny!"];

interface StoryViewerReactionsBarProps {
  onQuickReaction: (emoji: string, e: React.MouseEvent) => void;
  onQuickPreset: (preset: string, e: React.MouseEvent) => void;
}

export function StoryViewerReactionsBar({
  onQuickReaction,
  onQuickPreset,
}: StoryViewerReactionsBarProps) {
  return (
    <>
      {/* Quick Reaction Emoji Bar */}
      <div className="flex items-center justify-center gap-2">
        {QUICK_EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={(e) => onQuickReaction(emoji, e)}
            className="text-lg p-1.5 rounded-full bg-black/40 hover:bg-white/25 hover:scale-125 active:scale-95 transition-all cursor-pointer shadow-md"
            title={`React with ${emoji}`}
          >
            {emoji}
          </button>
        ))}
      </div>

      {/* Quick Reply Preset Pills */}
      <div className="flex items-center justify-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar">
        {QUICK_REPLY_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={(e) => onQuickPreset(preset, e)}
            className="px-2.5 py-0.5 text-[11px] font-medium text-white/90 bg-white/10 hover:bg-white/20 border border-white/15 rounded-full transition-all shrink-0 cursor-pointer active:scale-95"
          >
            {preset}
          </button>
        ))}
      </div>
    </>
  );
}
