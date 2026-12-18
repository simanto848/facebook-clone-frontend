"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { Avatar } from "@/components/ui";

export interface StoryCardPreviewProps {
  text: string;
  gradientBgClass: string;
  fontStyle: "sans" | "serif" | "mono";
  textAlign: "left" | "center" | "right";
  authorAvatar?: string | null;
  authorName?: string | null;
}

export function StoryCardPreview({
  text,
  gradientBgClass,
  fontStyle,
  textAlign,
  authorAvatar,
  authorName,
}: StoryCardPreviewProps) {
  if (!text.trim()) return null;

  return (
    <div className="space-y-1 pt-1">
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
        <Sparkles size={11} className="text-amber-400" />
        <span>Story Card Preview</span>
      </span>
      <div
        className={`h-36 rounded-2xl bg-linear-to-br ${gradientBgClass} p-4 flex flex-col justify-between shadow-xl relative overflow-hidden`}
      >
        <div className="flex items-center gap-2">
          <Avatar
            src={authorAvatar || "https://images.unsplash.com/photo-1779040622687-42bb00790c67?w=100"}
            name={authorName || "You"}
            size="xs"
          />
          <span className="text-[11px] font-semibold text-white/90">
            {authorName || "You"}
          </span>
        </div>

        <p
          className={`text-sm font-bold text-white line-clamp-4 ${
            fontStyle === "serif"
              ? "font-serif"
              : fontStyle === "mono"
              ? "font-mono"
              : "font-sans"
          } ${
            textAlign === "left"
              ? "text-left"
              : textAlign === "right"
              ? "text-right"
              : "text-center"
          }`}
        >
          {text}
        </p>

        <div className="text-[9px] text-white/60 text-right">Just now</div>
      </div>
    </div>
  );
}
