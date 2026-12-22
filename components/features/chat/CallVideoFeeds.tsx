"use client";

import React from "react";

interface CallVideoFeedsProps {
  remoteVideoRef: React.RefObject<HTMLVideoElement | null>;
  localVideoRef: React.RefObject<HTMLVideoElement | null>;
}

export function CallVideoFeeds({
  remoteVideoRef,
  localVideoRef,
}: CallVideoFeedsProps) {
  return (
    <div className="absolute inset-0 z-0 bg-black">
      <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />
      <div className="absolute top-4 right-4 z-20 w-28 h-36 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-900">
        <video ref={localVideoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
      </div>
    </div>
  );
}
