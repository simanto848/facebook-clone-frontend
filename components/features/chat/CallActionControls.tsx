"use client";

import React from "react";
import {
  Mic,
  MicOff,
  MonitorOff,
  PhoneOff,
  ScreenShare,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
} from "lucide-react";

export interface CallActionControlsProps {
  callType: "audio" | "video";
  isMuted: boolean;
  isVideoOff: boolean;
  isScreenSharing: boolean;
  isSpeakerOn: boolean;
  onToggleMute: () => void;
  onToggleVideo: () => void;
  onToggleScreenShare: () => void;
  onToggleSpeaker: () => void;
  onEndCall: () => void;
}

export function CallActionControls({
  callType,
  isMuted,
  isVideoOff,
  isScreenSharing,
  isSpeakerOn,
  onToggleMute,
  onToggleVideo,
  onToggleScreenShare,
  onToggleSpeaker,
  onEndCall,
}: CallActionControlsProps) {
  return (
    <div className="flex items-center justify-center gap-4 z-10 pt-4 border-t border-white/10 mt-auto">
      <button
        onClick={onToggleMute}
        className={`flex h-12 w-12 items-center justify-center rounded-full transition shadow-md cursor-pointer ${
          isMuted ? "bg-red-600 text-white hover:bg-red-500" : "bg-[#1f2937] text-white hover:bg-[#374151]"
        }`}
        title={isMuted ? "Unmute Mic" : "Mute Mic"}
      >
        {isMuted ? <MicOff size={18} /> : <Mic size={18} />}
      </button>

      {callType === "video" && (
        <>
          <button
            onClick={onToggleVideo}
            className={`flex h-12 w-12 items-center justify-center rounded-full transition shadow-md cursor-pointer ${
              isVideoOff ? "bg-red-600 text-white hover:bg-red-500" : "bg-[#1f2937] text-white hover:bg-[#374151]"
            }`}
            title={isVideoOff ? "Turn Camera On" : "Turn Camera Off"}
          >
            {isVideoOff ? <VideoOff size={18} /> : <Video size={18} />}
          </button>

          <button
            onClick={onToggleScreenShare}
            className={`flex h-12 w-12 items-center justify-center rounded-full transition shadow-md cursor-pointer ${
              isScreenSharing ? "bg-blue-600 text-white hover:bg-blue-500 ring-2 ring-blue-400/50" : "bg-[#1f2937] text-white hover:bg-[#374151]"
            }`}
            title={isScreenSharing ? "Stop Screen Share" : "Share Screen"}
          >
            {isScreenSharing ? <MonitorOff size={18} /> : <ScreenShare size={18} />}
          </button>
        </>
      )}

      <button
        onClick={onToggleSpeaker}
        className={`flex h-12 w-12 items-center justify-center rounded-full transition shadow-md cursor-pointer ${
          !isSpeakerOn ? "bg-red-600 text-white" : "bg-[#1f2937] text-white hover:bg-[#374151]"
        }`}
        title={isSpeakerOn ? "Speaker On" : "Speaker Off"}
      >
        {isSpeakerOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>

      <button
        onClick={onEndCall}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-600/30 hover:scale-105 transition-all cursor-pointer"
        title="End Call"
      >
        <PhoneOff size={22} />
      </button>
    </div>
  );
}
