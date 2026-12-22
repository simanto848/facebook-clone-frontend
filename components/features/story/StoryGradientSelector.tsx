"use client";

import React from "react";

export interface StoryGradientTheme {
  id: string;
  label: string;
  bgClass: string;
  preview: string;
  fallbackImg: string;
}

interface StoryGradientSelectorProps {
  themes: StoryGradientTheme[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function StoryGradientSelector({
  themes,
  selectedId,
  onSelect,
}: StoryGradientSelectorProps) {
  const activeLabel = (themes.find((t) => t.id === selectedId) || themes[0])?.label;

  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
        <span>Background Theme</span>
        <span className="text-[10px] text-slate-400 capitalize">{activeLabel}</span>
      </label>
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {themes.map((theme) => (
          <button
            key={theme.id}
            type="button"
            onClick={() => onSelect(theme.id)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer border shrink-0 ${
              selectedId === theme.id
                ? "border-blue-500 bg-blue-500/20 text-white shadow-sm ring-1 ring-blue-500/50"
                : "border-slate-700 bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            <span className={`w-3.5 h-3.5 rounded-full ${theme.preview} shrink-0`} />
            <span>{theme.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
