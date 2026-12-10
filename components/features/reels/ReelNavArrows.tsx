"use client";

import React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface ReelNavArrowsProps {
  onPrev: () => void;
  onNext: () => void;
}

export function ReelNavArrows({ onPrev, onNext }: ReelNavArrowsProps) {
  return (
    <div className="absolute right-4 top-16 z-20 flex flex-col gap-2">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/80 transition shadow-lg cursor-pointer"
        title="Previous Reel"
      >
        <ChevronUp size={18} />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/80 transition shadow-lg cursor-pointer"
        title="Next Reel"
      >
        <ChevronDown size={18} />
      </button>
    </div>
  );
}
