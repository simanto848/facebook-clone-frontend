"use client";

import React from "react";

interface FloatingReaction {
  id: number;
  emoji: string;
}

interface StoryViewerOverlaysProps {
  floatingReactions: FloatingReaction[];
  reactionToast: string | null;
}

export function StoryViewerOverlays({
  floatingReactions,
  reactionToast,
}: StoryViewerOverlaysProps) {
  return (
    <>
      {/* Floating animated reactions */}
      {floatingReactions.map((r) => (
        <div
          key={r.id}
          className="absolute bottom-28 right-8 z-40 text-4xl pointer-events-none animate-bounce"
        >
          {r.emoji}
        </div>
      ))}

      {reactionToast && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white text-xs font-medium shadow-xl pointer-events-none animate-in fade-in duration-200">
          {reactionToast}
        </div>
      )}
    </>
  );
}
