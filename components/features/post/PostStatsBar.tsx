"use client";

import React from "react";

export interface PostStatsBarProps {
  totalReactions: number;
  topReactionEmojis: (string | undefined)[];
  commentsCount: number;
  sharesCount: number;
  onOpenReactions: () => void;
  onToggleComments: () => void;
  onOpenShare: () => void;
}

export function PostStatsBar({
  totalReactions,
  topReactionEmojis,
  commentsCount,
  sharesCount,
  onOpenReactions,
  onToggleComments,
  onOpenShare,
}: PostStatsBarProps) {
  if (totalReactions === 0 && commentsCount === 0 && sharesCount === 0) {
    return null;
  }

  return (
    <div className="flex justify-between items-center px-5 py-3 text-xs text-slate-400 border-t border-[#1f2937]/50 mt-4">
      <button
        type="button"
        onClick={onOpenReactions}
        className="flex items-center gap-1.5 hover:underline focus:outline-none"
        title="View who reacted"
      >
        <div className="flex items-center -space-x-1.5">
          {topReactionEmojis.map((emoji, i) => (
            <span
              key={i}
              className="text-[13px] bg-[#111827] rounded-full p-0.5 border border-[#1f2937]"
            >
              {emoji}
            </span>
          ))}
        </div>
        <span>{totalReactions}</span>
      </button>

      <div className="flex items-center gap-3">
        {commentsCount > 0 && (
          <button onClick={onToggleComments} className="hover:underline">
            {commentsCount} comments
          </button>
        )}
        {sharesCount > 0 && (
          <button onClick={onOpenShare} className="hover:underline">
            {sharesCount} {sharesCount === 1 ? "share" : "shares"}
          </button>
        )}
      </div>
    </div>
  );
}
