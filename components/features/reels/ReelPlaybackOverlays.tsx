"use client";

import React from "react";
import { Heart, Play, Volume2, VolumeX } from "lucide-react";

export interface ReelPlaybackOverlaysProps {
  heartAnim: { x: number; y: number } | null;
  isPlaying: boolean;
  soundBadge: "muted" | "unmuted" | null;
}

export function ReelPlaybackOverlays({
  heartAnim,
  isPlaying,
  soundBadge,
}: ReelPlaybackOverlaysProps) {
  return (
    <>
      {/* Double-tap Floating Heart Animation */}
      {heartAnim && (
        <div
          className="absolute pointer-events-none z-40 -translate-x-1/2 -translate-y-1/2 animate-in zoom-in-50 fade-in duration-200"
          style={{ left: heartAnim.x, top: heartAnim.y }}
        >
          <Heart
            size={84}
            className="text-rose-500 fill-rose-500 drop-shadow-[0_0_24px_rgba(244,63,94,0.9)] animate-bounce"
          />
        </div>
      )}

      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
          <div className="h-16 w-16 rounded-full bg-black/60 flex items-center justify-center text-white">
            <Play size={28} className="fill-current ml-1" />
          </div>
        </div>
      )}

      {/* Sound Status Animated Pill */}
      {soundBadge && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
          <div className="flex items-center gap-2 rounded-full bg-black/80 px-4 py-2 text-xs font-semibold text-white shadow-2xl backdrop-blur-md animate-in fade-in zoom-in-90 duration-200">
            {soundBadge === "muted" ? (
              <>
                <VolumeX size={18} className="text-red-400" />
                <span>Muted</span>
              </>
            ) : (
              <>
                <Volume2 size={18} className="text-emerald-400" />
                <span>Sound On</span>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
