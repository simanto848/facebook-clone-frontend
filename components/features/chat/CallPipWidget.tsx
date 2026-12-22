"use client";

import React from "react";
import { GripVertical, Mic, MicOff, Maximize2, PhoneOff } from "lucide-react";
import { Avatar } from "@/components/ui";

interface CallPipWidgetProps {
  pipPos: { x: number; y: number } | null;
  remoteAudioRef: React.RefObject<HTMLAudioElement | null>;
  recipientName: string;
  recipientAvatar: string;
  isTargetOnline?: boolean;
  callStatus: string;
  durationFormatted: string;
  isMuted: boolean;
  onMouseDown: (e: React.MouseEvent) => void;
  onToggleMute: () => void;
  onExpand: () => void;
  onEndCall: (e?: React.MouseEvent) => void;
}

export function CallPipWidget({
  pipPos,
  remoteAudioRef,
  recipientName,
  recipientAvatar,
  isTargetOnline,
  callStatus,
  durationFormatted,
  isMuted,
  onMouseDown,
  onToggleMute,
  onExpand,
  onEndCall,
}: CallPipWidgetProps) {
  return (
    <div
      style={{
        left: pipPos ? `${pipPos.x}px` : undefined,
        top: pipPos ? `${pipPos.y}px` : undefined,
      }}
      className={`fixed z-50 flex items-center justify-between gap-3 w-80 p-3 bg-[#111827] border border-[#1f2937] rounded-2xl shadow-2xl animate-in slide-in-from-bottom-5 duration-200 pointer-events-auto cursor-grab active:cursor-grabbing select-none ${
        !pipPos ? "bottom-20 right-6" : ""
      }`}
      onMouseDown={onMouseDown}
    >
      <audio ref={remoteAudioRef} autoPlay />

      <div className="flex items-center gap-2 min-w-0">
        <GripVertical size={16} className="text-slate-500 shrink-0 cursor-grab active:cursor-grabbing" />
        <Avatar src={recipientAvatar} name={recipientName} size="md" online={isTargetOnline} />
        <div className="min-w-0">
          <p className="font-bold text-white text-xs truncate">{recipientName}</p>
          <span className="text-[10px] text-green-400 font-semibold block">
            {callStatus === "connected" ? durationFormatted : "Calling..."}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0" onMouseDown={(e) => e.stopPropagation()}>
        <button
          onClick={onToggleMute}
          className={`p-2 rounded-full transition cursor-pointer ${
            isMuted ? "bg-red-600 text-white" : "bg-[#1f2937] text-slate-300 hover:bg-[#374151]"
          }`}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <MicOff size={14} /> : <Mic size={14} />}
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onExpand();
          }}
          className="p-2 rounded-full bg-[#1f2937] text-slate-300 hover:bg-[#374151] transition cursor-pointer"
          title="Expand call"
        >
          <Maximize2 size={14} />
        </button>

        <button
          onClick={onEndCall}
          className="p-2 rounded-full bg-red-600 text-white hover:bg-red-500 transition cursor-pointer"
          title="End call"
        >
          <PhoneOff size={14} />
        </button>
      </div>
    </div>
  );
}
