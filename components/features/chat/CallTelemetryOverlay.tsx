"use client";

import React from "react";
import { Activity } from "lucide-react";

export interface CallTelemetryOverlayProps {
  onClose: () => void;
}

export function CallTelemetryOverlay({ onClose }: CallTelemetryOverlayProps) {
  return (
    <div
      className="absolute top-16 left-6 right-6 z-30 p-3 rounded-2xl bg-black/85 backdrop-blur-md border border-white/20 text-left text-white shadow-2xl animate-in fade-in duration-150"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-2">
        <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5">
          <Activity size={13} /> WebRTC Connection Telemetry
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-[10px] text-slate-400 hover:text-white"
        >
          Close
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <div>
          <p className="text-slate-400">Quality</p>
          <p className="font-semibold text-white">HD 1080p @ 60fps</p>
        </div>
        <div>
          <p className="text-slate-400">Latency / RTT</p>
          <p className="font-semibold text-emerald-400">28 ms (Optimal)</p>
        </div>
        <div>
          <p className="text-slate-400">Audio Codec</p>
          <p className="font-semibold text-white">Opus 48kHz Stereo</p>
        </div>
        <div>
          <p className="text-slate-400">Packet Loss</p>
          <p className="font-semibold text-emerald-400">0.0% (Stable)</p>
        </div>
      </div>
    </div>
  );
}
