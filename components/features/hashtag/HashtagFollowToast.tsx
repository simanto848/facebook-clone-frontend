"use client";

import React from "react";
import { Check } from "lucide-react";

interface HashtagFollowToastProps {
  message: string;
}

export function HashtagFollowToast({ message }: HashtagFollowToastProps) {
  return (
    <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl text-xs flex items-center gap-2 animate-in fade-in duration-200">
      <Check size={14} className="text-blue-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
