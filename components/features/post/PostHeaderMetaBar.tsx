"use client";

import React from "react";
import { Eye, BookOpen, Volume2, VolumeX, Copy, Check, Type } from "lucide-react";

interface PostHeaderMetaBarProps {
  createdAt: string;
  visibilityIcon: React.ReactNode;
  viewsCount: number;
  wordCount: number;
  readingTimeMin: number;
  hasTextContent: boolean;
  isSpeaking: boolean;
  copiedText: boolean;
  textSize: "sm" | "base" | "lg";
  onToggleSpeech: () => void;
  onCopyText: () => void;
  onCycleTextSize: () => void;
}

export function PostHeaderMetaBar({
  createdAt,
  visibilityIcon,
  viewsCount,
  wordCount,
  readingTimeMin,
  hasTextContent,
  isSpeaking,
  copiedText,
  textSize,
  onToggleSpeech,
  onCopyText,
  onCycleTextSize,
}: PostHeaderMetaBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400 mt-0.5">
      <span>{createdAt}</span>
      <span>•</span>
      <div className="flex items-center gap-1">{visibilityIcon}</div>
      <span>•</span>
      <span
        className="text-[10px] px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700/60 inline-flex items-center gap-1"
        title={`${viewsCount.toLocaleString()} views`}
      >
        <Eye size={10} className="text-slate-400" />
        <span>{viewsCount >= 1000 ? `${(viewsCount / 1000).toFixed(1)}k` : viewsCount}</span>
      </span>
      {wordCount > 10 && (
        <>
          <span>•</span>
          <span
            className="text-[10px] px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700/60 inline-flex items-center gap-1 cursor-default"
            title={`${wordCount} words • ~${readingTimeMin} min read`}
          >
            <BookOpen size={10} className="text-blue-400" />
            <span>{wordCount < 40 ? "< 1 min read" : `${readingTimeMin} min read`}</span>
          </span>
        </>
      )}
      {hasTextContent && (
        <>
          <span>•</span>
          <button
            type="button"
            onClick={onToggleSpeech}
            className={`text-[10px] px-1.5 py-0.5 rounded-md border inline-flex items-center gap-1 transition cursor-pointer ${
              isSpeaking
                ? "bg-blue-600/30 text-blue-300 border-blue-500/50 animate-pulse"
                : "bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-700/60"
            }`}
            title={isSpeaking ? "Stop listening" : "Listen to post"}
          >
            {isSpeaking ? <VolumeX size={10} className="text-blue-400" /> : <Volume2 size={10} />}
            <span>{isSpeaking ? "Speaking..." : "Listen"}</span>
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={onCopyText}
            className="text-[10px] px-1.5 py-0.5 rounded-md border bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-700/60 inline-flex items-center gap-1 transition cursor-pointer"
            title="Copy post text to clipboard"
          >
            {copiedText ? (
              <>
                <Check size={10} className="text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={10} />
                <span>Copy</span>
              </>
            )}
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={onCycleTextSize}
            className="text-[10px] px-1.5 py-0.5 rounded-md border bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-700/60 inline-flex items-center gap-1 transition cursor-pointer"
            title={`Font size: ${textSize === "sm" ? "Standard" : textSize === "base" ? "Medium" : "Large"} (Click to cycle)`}
          >
            <Type size={10} />
            <span>{textSize === "sm" ? "A" : textSize === "base" ? "A+" : "A++"}</span>
          </button>
        </>
      )}
    </div>
  );
}
