"use client";

import React, { useState } from "react";
import { ArrowLeft, Keyboard, Volume2, VolumeX } from "lucide-react";

export interface ReelTopControlsBarProps {
  onBack: () => void;
  isAutoplay: boolean;
  onToggleAutoplay: () => void;
  activeIndex: number;
  totalCount: number;
  playbackSpeed: number;
  onCycleSpeed: (e: React.MouseEvent) => void;
  isMuted: boolean;
  volume: number;
  onToggleSound: (e: React.MouseEvent) => void;
  onVolumeChange: (volume: number) => void;
  onOpenShortcuts: () => void;
}

export function ReelTopControlsBar({
  onBack,
  isAutoplay,
  onToggleAutoplay,
  activeIndex,
  totalCount,
  playbackSpeed,
  onCycleSpeed,
  isMuted,
  volume,
  onToggleSound,
  onVolumeChange,
  onOpenShortcuts,
}: ReelTopControlsBarProps) {
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  return (
    <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 text-xs font-bold text-white hover:bg-black/70 transition cursor-pointer"
      >
        <ArrowLeft size={16} />
        <span>Feed</span>
      </button>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleAutoplay();
          }}
          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 transition cursor-pointer backdrop-blur-md ${
            isAutoplay
              ? "bg-blue-600/70 text-white border border-blue-400/40"
              : "bg-black/50 text-slate-300 hover:text-white"
          }`}
          title={isAutoplay ? "Continuous Autoplay ON" : "Continuous Autoplay OFF"}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isAutoplay ? "bg-emerald-400 animate-pulse" : "bg-slate-400"}`} />
          <span>{isAutoplay ? "Autoplay" : "Single"}</span>
        </button>
        <span className="text-[11px] font-mono font-bold bg-black/50 px-2.5 py-1 rounded-full text-slate-300">
          {activeIndex + 1} / {totalCount}
        </span>
        {/* Playback speed button */}
        <button
          type="button"
          onClick={onCycleSpeed}
          className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold transition cursor-pointer backdrop-blur-md bg-black/50 text-slate-200 hover:text-white hover:bg-black/75 border border-white/10"
          title="Cycle Playback Speed (0.5x, 1x, 1.25x, 1.5x, 2x)"
        >
          {playbackSpeed}x
        </button>

        {/* Volume Control with hover slider */}
        <div
          className="relative flex items-center"
          onMouseEnter={() => setShowVolumeSlider(true)}
          onMouseLeave={() => setShowVolumeSlider(false)}
        >
          <button
            type="button"
            onClick={onToggleSound}
            className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition cursor-pointer"
            title={isMuted ? "Unmute audio" : `Mute audio (${Math.round(volume * 100)}%)`}
          >
            {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>

          {showVolumeSlider && (
            <div
              className="absolute right-full mr-1 px-2.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 flex items-center gap-1.5 animate-in fade-in duration-150 z-30"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="w-16 h-1 accent-blue-500 cursor-pointer"
              />
              <span className="text-[10px] font-mono text-slate-300 w-6 text-right">
                {isMuted ? 0 : Math.round(volume * 100)}%
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenShortcuts}
          className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition cursor-pointer"
          title="Keyboard Shortcuts (?)"
        >
          <Keyboard size={18} />
        </button>
      </div>
    </div>
  );
}
