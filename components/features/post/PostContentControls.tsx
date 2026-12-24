"use client";

import React from "react";
import { Languages, Sparkles } from "lucide-react";

interface PostContentControlsProps {
  translating: boolean;
  isTranslated: boolean;
  onToggleTranslation: () => void;
  showTakeawaysToggle: boolean;
  showTldr: boolean;
  onToggleTldr: () => void;
}

export function PostContentControls({
  translating,
  isTranslated,
  onToggleTranslation,
  showTakeawaysToggle,
  showTldr,
  onToggleTldr,
}: PostContentControlsProps) {
  return (
    <div className="flex items-center gap-2 pt-0.5">
      <button
        type="button"
        onClick={onToggleTranslation}
        disabled={translating}
        className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-blue-400 transition cursor-pointer"
      >
        <Languages size={12} className={translating ? "animate-spin text-blue-400" : "text-slate-400"} />
        <span>
          {translating ? "Translating..." : isTranslated ? "See Original" : "See Translation"}
        </span>
      </button>
      {isTranslated && (
        <span className="text-[10px] text-slate-500 font-medium italic">
          • Translated from auto-detected language
        </span>
      )}
      {showTakeawaysToggle && (
        <button
          type="button"
          onClick={onToggleTldr}
          className={`inline-flex items-center gap-1 text-[11px] font-medium transition cursor-pointer ${
            showTldr ? "text-purple-300 font-semibold" : "text-slate-400 hover:text-purple-400"
          }`}
        >
          <Sparkles size={11} className={showTldr ? "text-purple-400" : "text-slate-400"} />
          <span>{showTldr ? "Hide Takeaways" : "Quick Takeaways"}</span>
        </button>
      )}
    </div>
  );
}
