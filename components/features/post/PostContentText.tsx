"use client";

import React from "react";

interface PostContentTextProps {
  content: string;
  translatedContent?: string;
  isTranslated: boolean;
  isExpanded: boolean;
  textSize: "sm" | "base" | "lg";
  onToggleExpand: () => void;
}

export function PostContentText({
  content,
  translatedContent,
  isTranslated,
  isExpanded,
  textSize,
  onToggleExpand,
}: PostContentTextProps) {
  const sizeClass =
    textSize === "lg"
      ? "text-base leading-loose"
      : textSize === "base"
      ? "text-[15px] leading-relaxed"
      : "text-sm leading-relaxed";

  const isLong = Boolean(content && content.length > 280);

  return (
    <p className={`${sizeClass} text-slate-200 whitespace-pre-wrap transition-all duration-150`}>
      {isTranslated
        ? translatedContent
        : isLong && !isExpanded
        ? content.slice(0, 280) + "..."
        : content}
      {!isTranslated && isLong && (
        <button
          type="button"
          onClick={onToggleExpand}
          className="ml-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 hover:underline cursor-pointer inline-block"
        >
          {isExpanded ? "See Less" : "See More"}
        </button>
      )}
    </p>
  );
}
