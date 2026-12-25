"use client";

import React from "react";
import { Check } from "lucide-react";

interface MemoriesToastBannerProps {
  message: string;
}

export function MemoriesToastBanner({ message }: MemoriesToastBannerProps) {
  return (
    <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-2xl text-xs flex items-center gap-2 animate-in fade-in duration-200">
      <Check size={16} className="text-emerald-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
