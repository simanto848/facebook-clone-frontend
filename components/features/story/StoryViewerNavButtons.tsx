"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface StoryViewerNavButtonsProps {
  currentIndex: number;
  totalStories: number;
  onNavigate: (newIndex: number) => void;
}

export function StoryViewerNavButtons({
  currentIndex,
  totalStories,
  onNavigate,
}: StoryViewerNavButtonsProps) {
  return (
    <>
      {currentIndex > 0 && (
        <button
          onClick={() => onNavigate(currentIndex - 1)}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/50 hover:bg-black/80 flex items-center justify-center text-white transition cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>
      )}

      {currentIndex < totalStories - 1 && (
        <button
          onClick={() => onNavigate(currentIndex + 1)}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/50 hover:bg-black/80 flex items-center justify-center text-white transition cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>
      )}
    </>
  );
}
