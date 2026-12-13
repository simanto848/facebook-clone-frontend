"use client";

import React from "react";
import { Minimize2, Wifi } from "lucide-react";
import { Badge } from "@/components/ui";

export interface CallHeaderOverlayProps {
  callType: "audio" | "video";
  callStatus: "calling" | "connecting" | "connected" | "ended";
  durationFormatted: string;
  onToggleStats: () => void;
  onMinimize: () => void;
}

export function CallHeaderOverlay({
  callType,
  callStatus,
  durationFormatted,
  onToggleStats,
  onMinimize,
}: CallHeaderOverlayProps) {
  return (
    <div className="flex items-center justify-between z-10">
      <div className="flex items-center gap-1.5">
        <Badge variant="glass">
          {callType === "video" ? "HD Video Call" : "Voice Call"}
        </Badge>

        {callStatus === "connected" && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleStats();
            }}
            className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold hover:bg-emerald-500/25 transition cursor-pointer"
            title="Connection Quality & Stats"
          >
            <Wifi size={11} className="text-emerald-400 animate-pulse" />
            <span>HD • 28ms</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Badge variant={callStatus === "connected" ? "success" : "warning"} pulse>
          {callStatus === "calling"
            ? "Ringing..."
            : callStatus === "connecting"
            ? "Connecting..."
            : callStatus === "ended"
            ? "Call Ended"
            : durationFormatted}
        </Badge>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onMinimize();
          }}
          className="p-1.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
          title="Minimize call to PIP"
        >
          <Minimize2 size={15} />
        </button>
      </div>
    </div>
  );
}
