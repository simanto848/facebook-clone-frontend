"use client";

import React from "react";
import { Info, Phone, Search, Video } from "lucide-react";

export interface ChatHeaderActionsProps {
  isSearchOpen: boolean;
  showInfoPanel: boolean;
  onToggleSearch: () => void;
  onAudioCall: () => void;
  onVideoCall: () => void;
  onToggleInfoPanel: () => void;
}

export function ChatHeaderActions({
  isSearchOpen,
  showInfoPanel,
  onToggleSearch,
  onAudioCall,
  onVideoCall,
  onToggleInfoPanel,
}: ChatHeaderActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onToggleSearch}
        className={`flex h-10 w-10 items-center justify-center rounded-xl transition cursor-pointer ${
          isSearchOpen
            ? "bg-blue-600/30 text-blue-400 border border-blue-500/40"
            : "bg-[#1f2937] text-slate-400 hover:bg-[#263247] hover:text-white"
        }`}
        title={isSearchOpen ? "Close search" : "Search in conversation"}
      >
        <Search size={18} />
      </button>

      <button
        onClick={onAudioCall}
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f2937] text-slate-400 transition hover:bg-[#263247] hover:text-white cursor-pointer"
        title="Voice Call"
      >
        <Phone size={18} />
      </button>

      <button
        onClick={onVideoCall}
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f2937] text-slate-400 transition hover:bg-[#263247] hover:text-white cursor-pointer"
        title="Video Call"
      >
        <Video size={18} />
      </button>

      <button
        onClick={onToggleInfoPanel}
        className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
          showInfoPanel
            ? "bg-blue-500/20 text-blue-400"
            : "bg-[#1f2937] text-slate-400 hover:bg-[#263247] hover:text-white"
        }`}
      >
        <Info size={18} />
      </button>
    </div>
  );
}
