"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface StoriesScrollButtonsProps {
  canScrollLeft: boolean;
  canScrollRight: boolean;
  onScrollLeft: () => void;
  onScrollRight: () => void;
}

export function StoriesScrollButtons({
  canScrollLeft,
  canScrollRight,
  onScrollLeft,
  onScrollRight,
}: StoriesScrollButtonsProps) {
  return (
    <>
      {canScrollLeft && (
        <button
          type="button"
          onClick={onScrollLeft}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-slate-900/90 border border-slate-700 text-white flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 shadow-xl transition opacity-90 hover:opacity-100"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>
      )}

      {canScrollRight && (
        <button
          type="button"
          onClick={onScrollRight}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-slate-900/90 border border-slate-700 text-white flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 shadow-xl transition opacity-90 hover:opacity-100"
          aria-label="Scroll right"
        >
          <ChevronRight size={20} />
        </button>
      )}
    </>
  );
}
