"use client";

import React from "react";
import { Avatar } from "@/components/ui";

export interface CallRecipientStatusProps {
  name: string;
  avatar: string;
  isOnline?: boolean;
  callStatus: "calling" | "connecting" | "connected" | "ended";
}

export function CallRecipientStatus({
  name,
  avatar,
  isOnline,
  callStatus,
}: CallRecipientStatusProps) {
  return (
    <div className="flex flex-col items-center justify-center my-auto space-y-4 z-10">
      <div className="relative">
        <Avatar src={avatar} name={name} size="2xl" online={isOnline} />
        {callStatus === "calling" && (
          <span className="animate-ping absolute inset-0 rounded-full border-2 border-blue-500 opacity-75" />
        )}
      </div>

      <div className="space-y-1">
        <h3 className="text-xl font-extrabold text-white">{name}</h3>
        <p className="text-xs text-slate-400">
          {callStatus === "calling"
            ? "Ringing recipient..."
            : callStatus === "connecting"
            ? "Connecting..."
            : callStatus === "ended"
            ? "Call ended"
            : "Connected"}
        </p>
      </div>
    </div>
  );
}
