"use client";

import React from "react";
import { Check, Copy, Download, Play, Settings } from "lucide-react";
import { Badge } from "@/components/ui";

export interface MemoryHeaderActionsProps {
  filteredCount: number;
  totalCount: number;
  hasHiddenPreferences: boolean;
  copiedSummary: boolean;
  onPlaySlideshow: () => void;
  onOpenPreferences: () => void;
  onCopySummary: () => void;
  onExportMemories: () => void;
}

export function MemoryHeaderActions({
  filteredCount,
  totalCount,
  hasHiddenPreferences,
  copiedSummary,
  onPlaySlideshow,
  onOpenPreferences,
  onCopySummary,
  onExportMemories,
}: MemoryHeaderActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <Badge variant="primary">{filteredCount} Memories</Badge>
      {filteredCount > 0 && (
        <button
          type="button"
          onClick={onPlaySlideshow}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md transition cursor-pointer"
          title="Play Memories Recap Slideshow"
        >
          <Play size={12} className="fill-current" />
          <span>Play Recap</span>
        </button>
      )}
      {totalCount > 0 && (
        <>
          <button
            type="button"
            onClick={onOpenPreferences}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition cursor-pointer ${
              hasHiddenPreferences
                ? "bg-purple-600/30 text-purple-300 border-purple-500/50"
                : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700"
            }`}
            title="Configure memories & hidden preferences"
          >
            <Settings size={13} />
            <span>Preferences</span>
            {hasHiddenPreferences && (
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
            )}
          </button>
          <button
            type="button"
            onClick={onCopySummary}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
            title="Copy summary to clipboard"
          >
            {copiedSummary ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
            <span>{copiedSummary ? "Copied" : "Copy"}</span>
          </button>
          <button
            type="button"
            onClick={onExportMemories}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border border-purple-500/30 transition cursor-pointer"
            title="Export memories as JSON"
          >
            <Download size={13} />
            <span>Export</span>
          </button>
        </>
      )}
    </div>
  );
}
