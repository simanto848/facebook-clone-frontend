"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";

interface NotificationsToastBannerProps {
  message: string;
}

export function NotificationsToastBanner({ message }: NotificationsToastBannerProps) {
  return (
    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs flex items-center gap-2 animate-in fade-in duration-200">
      <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
